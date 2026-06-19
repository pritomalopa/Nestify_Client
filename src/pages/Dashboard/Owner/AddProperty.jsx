import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import PropertyForm from '../../../components/PropertyForm';

const AddProperty = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const handleAdd = async (data) => {
    try {
      await axiosSecure.post('/properties', {
        ...data,
        ownerEmail: user.email,
        ownerName: user.displayName,
      });
      toast.success('Property submitted for admin approval');
      navigate('/dashboard/my-properties');
    } catch (error) {
      toast.error('Could not add property');
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">Add a New Property</h1>
      <p className="mt-1 text-sm text-forest-500 dark:text-sand-400">
        Your listing will be reviewed by an admin before it goes live.
      </p>

      <div className="mt-6">
        <PropertyForm onSubmit={handleAdd} submitLabel="Submit for Approval" />
      </div>
    </div>
  );
};

export default AddProperty;
