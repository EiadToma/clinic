"use client";

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { loginRequest } from '../redux/UserSlice';
import SuccessToaster from '../Components/SuccessToaster';

const Login = () => {
  const [userName, setUserName] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const dispatch = useDispatch();
  const router = useRouter();
  const credentials = useSelector((state) => state.user.loginRequest?.data);
  const loading = useSelector((state) => state.user.loginRequest?.isLoading);
  const loginError = useSelector((state) => state.user.loginRequest?.message);
  const token = credentials?.token;
  const userInfo = credentials?.user;

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      if (userInfo) {
        if (Number(userInfo.type) === 0 || Number(userInfo.type) === 2) router.replace('/patients');
        else if (Number(userInfo.type) === 1) router.replace('/secertaria');
      }
    }
  }, [token, userInfo, router]);

  return (
    <div className="login-page">
      {loading && <SuccessToaster title="Logging in..." />}
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">Login to Your Account</h2>

        <form className="flex flex-col space-y-4" onSubmit={event => {
          event.preventDefault();
          if (!loading && userName && userPassword) dispatch(loginRequest({ user_name: userName, password: userPassword }));
        }}>
          <div>
            <label htmlFor="login-username" className="block text-gray-700 font-medium mb-1">Username</label>
            <input
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-400 focus:outline-none"
              id="login-username" name="username" autoComplete="username" required
              placeholder="Enter your username"
              onChange={(e) => setUserName(e.target.value)}
              value={userName}
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-gray-700 font-medium mb-1">Password</label>
            <input
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-400 focus:outline-none"
              id="login-password" name="password" autoComplete="current-password" required
              placeholder="Enter your password"
              type="password"
              onChange={(e) => setUserPassword(e.target.value)}
              value={userPassword}
            />
          </div>

          {loginError && <p role="alert" className="text-red-700">{loginError}</p>}
          <button
            type="submit"
            disabled={loading || !userName || !userPassword}
            className={`mt-4 w-full py-2 rounded-lg text-white font-semibold transition-all duration-200 ${
              userName && userPassword
                ? 'bg-sky-500 hover:bg-sky-600'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
