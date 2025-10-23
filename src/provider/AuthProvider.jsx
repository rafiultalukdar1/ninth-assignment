import React, { createContext, useEffect, useState } from 'react';
import app from '../firebase/firebase.config';
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";

const googleProvider = new GoogleAuthProvider();
const auth = getAuth(app);

console.log(auth.currentUser)

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null);

    console.log(user);

    // Register 
    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    // Google
    const createUserGoogle = () => {
        return signInWithPopup(auth, googleProvider);
    }

    // Log In
    const logIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    }

    // Log Out
    const logOut = () => {
        return signOut(auth);
    }

    // Profile
    const updateUser = (userInfo, updatedData) => {
        return updateProfile(userInfo, updatedData);
    };

    



    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        })
        return () => {
            unsubscribe();
        }
    },[]);

    const authData = {
        user,
        setUser,
        createUser,
        updateUser,
        createUserGoogle,
        logIn,
        logOut,
    }


    return <>
        <AuthContext value={authData}>{children}</AuthContext>
    </>;
};

export default AuthProvider;