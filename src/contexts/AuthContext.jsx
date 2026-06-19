import { createContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
  GoogleAuthProvider,
} from 'firebase/auth';
import { auth } from '../firebase/firebase.config';
import axiosPublic from '../api/axiosPublic';

export const AuthContext = createContext(null);

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  const registerUser = async (name, email, password, photo) => {
    setLoading(true);
    // Step 1: create the auth account in Firebase. If this throws, nothing else
    // has happened yet, so it's safe to let the error bubble up as-is.
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName: name, photoURL: photo });

    // Step 2: mirror the user into our own database. This is best-effort — if the
    // Express server happens to be down or unreachable at this exact moment, we do
    // NOT want to leave the user stuck with a Firebase account that failed to
    // register (which would make every future registration attempt fail with
    // "email already in use"). onAuthStateChanged -> POST /auth/jwt below will
    // auto-create the Mongo record as a 'tenant' on the very next auth state change
    // anyway, so this call is a nice-to-have, not a hard requirement.
    try {
      await axiosPublic.post('/auth/register', { name, email, password, photo });
    } catch (mirrorError) {
      console.error('Could not mirror new user to the database (continuing anyway):', mirrorError);
    }

    return result;
  };

  const loginUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const loginWithGoogle = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  const logoutUser = () => {
    localStorage.removeItem('access-token');
    return signOut(auth);
  };

  const updateUserProfile = (name, photo) => {
    return updateProfile(auth.currentUser, { displayName: name, photoURL: photo });
  };

  // Keep our app in sync with Firebase's auth state, and mint our own JWT for API calls.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser?.email) {
        try {
          const res = await axiosPublic.post('/auth/jwt', {
            email: currentUser.email,
            name: currentUser.displayName,
            photo: currentUser.photoURL,
          });
          localStorage.setItem('access-token', res.data.token);
          setRole(res.data.user.role);
        } catch (err) {
          console.error('Could not retrieve access token', err);
        }
      } else {
        localStorage.removeItem('access-token');
        setRole(null);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const authInfo = {
    user,
    role,
    loading,
    registerUser,
    loginUser,
    loginWithGoogle,
    logoutUser,
    updateUserProfile,
  };

  return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
