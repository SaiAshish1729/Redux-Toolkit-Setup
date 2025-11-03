import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getOtherUserThunk } from '../../store/slice/user/user.thunk';

const OtherUsers = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getOtherUserThunk());
    }, []);
    const otherUser = useSelector(state => state.userReducer.otherUsers);
    // console.log("Other-users :", otherUser);
    return (
        <div>
            Other Users :
            <div>
                {
                    otherUser && otherUser.length > 0 && otherUser.map((other) => (
                        <div key={other._id} className="mt-4 p-4 border border-gray-300 rounded">
                            <p>_id : {other._id}</p>
                            <p>Full_Name : {other.fullName}</p>
                            <p>User_Name : {other.username}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default OtherUsers
