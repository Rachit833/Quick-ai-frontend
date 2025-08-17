
import { useUser, useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import axios from 'axios'
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Community = () => {
  const [creations, setCreations] = useState([]);
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const { getToken } = useAuth();

  const fetchCreations = async () => {
    try {
      const { data } = await axios.get('/api/user/get-published-creations', {
        headers: { Authorization: `Bearer ${await getToken()}` }
      });
      if (data.success) {
        setCreations(data.creations);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  const imageLikeToggle = async (id) => {
    try {
      const { data } = await axios.post('/api/user/like-creation', { id }, {
        headers: { Authorization: `Bearer ${await getToken()}` }
      });

      if (data.success) {
        toast.success(data.message);
        await fetchCreations();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) {
      fetchCreations();
    }
  }, [user]);

  if (loading) {
    return <div className="p-1">Loading...</div>;
  }

  if (creations.length === 0) {
    return <div className="p-1">No creations found in the community yet.</div>;
  }

  return !loading ?(
    <div className="p-1">
      <h1 className="text-md mb-1">Community</h1>
      <div className="grid grid-cols-2 gap-1">
        {creations.map(c => (
          <div key={c.id} className="relative aspect-square">
            <img src={c.content} alt="" className="w-full h-full object-cover rounded-sm" />
            <div className="absolute inset-0 flex flex-col justify-end p-1 hover:bg-black/30">
              <p className="text-[10px] text-white line-clamp-1">{c.prompt}</p>
              <div className="flex justify-between text-white text-[10px]">
                <span>{c.userName}</span>
                <div className="flex items-center gap-0.5">
                  {c.likes.length}
                  <Heart 
                    onClick={() => imageLikeToggle(c.id)} 
                    className={`w-2.5 h-2.5 ${c.likes.includes(user?.id) ? 'fill-red-500' : ''}`}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ) : (
    <div className="flex justify-center items-center h-full">
      <span className="w-10 h-10 my-1 rounded-full border-3 border-primary
       border-t-transparent animate-spin">

      </span>
    </div>
  )
};

export default Community;