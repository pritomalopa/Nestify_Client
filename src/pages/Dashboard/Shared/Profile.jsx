import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaCamera } from 'react-icons/fa';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useRole from '../../../hooks/useRole';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { uploadImageToImgBB } from '../../../utils/imageUpload';

const Profile = () => {
  const { user, updateUserProfile } = useAuth();
  const { role } = useRole();
  const axiosSecure = useAxiosSecure();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({ name: '', photo: '', phone: '', address: '' });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axiosSecure.get(`/users/${user.email}`);
        setProfile(res.data);
        setForm({
          name: res.data.name || '',
          photo: res.data.photo || '',
          phone: res.data.phone || '',
          address: res.data.address || '',
        });
      } catch (error) {
        toast.error('Could not load profile');
      } finally {
        setLoading(false);
      }
    };
    if (user?.email) fetchProfile();
  }, [user?.email, axiosSecure]);

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageToImgBB(file);
      setForm((prev) => ({ ...prev, photo: url }));
    } catch {
      toast.error('Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axiosSecure.patch(`/users/${user.email}`, form);
      await updateUserProfile(form.name, form.photo);
      toast.success('Profile updated');
    } catch (error) {
      toast.error('Could not update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">My Profile</h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5 rounded-2xl bg-white p-6 shadow-soft dark:bg-forest-900/40">
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <img src={form.photo || 'https://i.pravatar.cc/100?img=3'} alt="" className="h-24 w-24 rounded-full object-cover" onError={(e) => { e.target.src = 'https://i.pravatar.cc/100?img=3'; }} />
            <label className="absolute bottom-0 right-0 cursor-pointer rounded-full bg-sand-500 p-2 text-forest-950">
              <FaCamera size={12} />
              <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
            </label>
          </div>
          {uploading && <p className="text-xs text-forest-400">Uploading...</p>}
          <span className="rounded-full bg-forest-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-forest-700 dark:bg-forest-800 dark:text-sand-200">
            {role}
          </span>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Full Name</label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="input-field"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Email</label>
          <input value={profile?.email || ''} disabled className="input-field opacity-70" />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Phone</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="input-field"
            placeholder="+880 1XXXXXXXXX"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Address</label>
          <textarea
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            rows={2}
            className="input-field"
          />
        </div>

        <button type="submit" disabled={saving} className="btn-primary w-full">
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
