import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import PropertyForm from '../../../components/PropertyForm';
import LoadingSpinner from '../../../components/LoadingSpinner';

const UpdateProperty = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await axiosSecure.get(`/properties/${id}`);
        setProperty(res.data);
      } catch (error) {
        toast.error('Could not load property');
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id, axiosSecure]);

  const handleUpdate = async (data) => {
    try {
      await axiosSecure.patch(`/properties/${id}`, data);
      toast.success('Property updated and resubmitted for approval');
      navigate('/dashboard/my-properties');
    } catch (error) {
      toast.error('Could not update property');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!property) return <p>Property not found.</p>;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-forest-900 dark:text-sand-50">Update Property</h1>
      <p className="mt-1 text-sm text-forest-500 dark:text-sand-400">
        Editing will resubmit this listing for admin approval.
      </p>

      <div className="mt-6">
        <PropertyForm initialData={property} onSubmit={handleUpdate} submitLabel="Update Property" />
      </div>
    </div>
  );
};

export default UpdateProperty;
