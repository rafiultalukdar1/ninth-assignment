import React, { useState, useContext } from 'react';
import { toast } from 'react-toastify';
import { AuthContext } from '../provider/AuthProvider';
import { updateProfile } from 'firebase/auth';

const ProfileEdit = () => {
    const { user } = useContext(AuthContext);
    const [displayName, setDisplayName] = useState(user?.displayName || '');
    const [photoURL, setPhotoURL] = useState(user?.photoURL || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        updateProfile(user, { displayName, photoURL })
            .then(() => {
                toast.success('Profile updated successfully!');
                window.location.href = '/profile';
            })
            .catch(error => toast.error(error.message));
    };

    return (
        <div className='py-[50px] md:py-[75px]'>
            <div className='container'>
                <form onSubmit={handleSubmit} className='p-[15px] md:py-[30px] md:px-[35px] bg-white rounded-lg shadow-xl my-[24] max-w-[500px] w-full mx-auto'>
                    <fieldset className="flex flex-col gap-1.5">
                        <h2 className='text-[20px] md:text-[25px] text-[3141414] font-semibold'>Update Profile!</h2>
                        <label className="form-label">Your Name</label>
                        <input name='name' className='form-input' type="text" placeholder="Enter your name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />

                        <label className="form-label">Photo URL</label>
                        <input name='photo' className='form-input w-full' type="text" placeholder="Photo URL"  value={photoURL} onChange={(e) => setPhotoURL(e.target.value)} />

                        <button type="submit" className='py-2 w-full bg-[#288A49] rounded mt-5 text-white text-[18px] font-medium'>
                            Update Profile
                        </button>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default ProfileEdit;
