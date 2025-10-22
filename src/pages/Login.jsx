import React, { use, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link } from 'react-router';
import { toast } from 'react-toastify';
import { AuthContext } from '../provider/AuthProvider';

const Login = () => {

    const [showPass, setShowPass] = useState(false);
    const { setUser, logIn, createUserGoogle} = use(AuthContext);

    // Form Login
    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        logIn(email, password)
            .then(result => {
                e.target.reset();
                toast.success(result, "Registration successful!");
            })
            .catch(error => {
                toast.error(error.message);
            })
    }

    // Google SignIn
    const handleGoogleSignIn = () => {
        createUserGoogle()
            .then(result => {
                const user = result.user;
                setUser(user);
            })
            .catch(error => {
                console.log(error);
                toast.error(error.message);
            });
    };

    return (
        <>
            <div className='py-[65px] lg:py-[95px]'>
                <div className='container'>
                    <div className='max-w-[510px] mx-auto px-[25px] md:px-[40px] py-[30px] md:py-[48px] bg-white shadow-xl rounded-[6px]'>
                        <h2 className='text-[#141414] text-center text-[24px] md:text-[28px] lg:text-[32px] font-semibold'>Login your account</h2>
                        <span className='block bg-[#E7E7E7] h-px w-full my-[18px] md:my-[25px]'></span>

                        <form onSubmit={handleLogin}>
                            <fieldset className="fieldset">
                                {/* Email Field */}
                                <label className="form-label">Email address</label>
                                <input name='email' className='form-input' type="email" placeholder="Enter your email address"/>
                                {/* Password Field */}
                                <label className="form-label">Password</label>
                                <div className='relative'>
                                    <input name='password' className='form-input' type={showPass ? 'text' : 'password'} placeholder="Enter your password"/>
                                    <span onClick={() => setShowPass(!showPass)} className='absolute top-1/2 -translate-y-1/2 right-5 cursor-pointer text-[#141414]'>{showPass ? <FaEyeSlash size={20} /> : <FaEye size={20} />}</span>
                                </div>
                                <button className='pt-2 text-[#141414] text-start text-[14px] hover:underline duration-300'>Forgot Password?</button>
                                {/* Button */}
                                <button type="submit" className='py-[8px] w-full bg-[#288A49] rounded-[4px] mt-[16px] text-white text-[18px] font-medium'>Login</button>
                            </fieldset>
                        </form>
                        <div className='divider my-[22px] text-[#141414]'>OR</div>
                        <button onClick={handleGoogleSignIn} className='flex items-center justify-center gap-2 w-full border border-[#288A49] py-2 bg-[#EAF3EB] rounded-[4px] text-[15px] text-[#141414] font-medium'><svg aria-label="Google logo" width="20" height="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="transparent"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg><span>Sign up with Google</span></button>
                        <p className='text-center text-[#464545] text-[16px] font-medium pt-[22px]'>Don't have an account? <Link className='text-[#288A49] font-semibold' to='/register'>Register</Link></p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Login;