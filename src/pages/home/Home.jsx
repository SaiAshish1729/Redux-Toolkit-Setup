import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import { getOtherUserThunk, logoutUserThunk, userProfileThunk } from '../../store/slice/user/user.thunk';
import toast from 'react-hot-toast';

const Home = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = async () => {
        const res = await dispatch(logoutUserThunk());
        toast.success(res.payload.message);
        navigate("/login");
    }

    const navigateOtherPage = () => {
        navigate("/other-users");
    }

    useEffect(() => {
        dispatch(userProfileThunk());
    }, []);
    const user = useSelector(state => state.userReducer.userProfile);

    return (
        <>
            <div>
                _id : {user?._id} <br />
                Full_Name : {user?.fullName} <br />
                User_Name : {user?.username} <br />
                Gender : {user?.gender} <br /> <br />
                <button className="text-blue-400 underline" onClick={handleLogout}>Logout</button>
            </div>
            <button className="text-blue-400 underline" onClick={navigateOtherPage}>Users</button>
        </>

    )
}

export default Home
