"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt:', { email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex">
          {/* Left Side - Login Form */}
          <div className="w-3/5 p-8">
            <div className="max-w-md mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Đăng nhập</h2>
                <p className="text-gray-600">Chào mừng bạn quay trở lại!</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-4 py-2 pl-12 bg-[#DCE0E3] text-black border rounded focus:outline-[#00A6F4]"
                      placeholder="Nhập email của bạn"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Mật khẩu
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <input
                      type="password"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full px-4 py-2 pl-12 bg-[#DCE0E3] text-black border rounded focus:outline-[#00A6F4]"
                      placeholder="Nhập mật khẩu của bạn"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="w-full text-right text-sm text-black mb-4 hover:text-[#00A6F4] transition">
                    <Link href="/forgot-password" className="hover:underline">
                      Quên mật khẩu?
                    </Link>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#00A6F4] text-white py-2 rounded hover:bg-[#0095e0] mb-4 disabled:opacity-60"
                >
                  Đăng nhập
                </button>

                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Chưa có tài khoản?{' '}
                    <Link href="/register" className="font-medium text-[#00A6F4] hover:underline">
                      Đăng ký ngay
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Right Side - Branding */}
          <div className="w-2/5 bg-[#00A6F4] text-white flex flex-col items-center justify-center rounded-tr-[80px] rounded-br-[80px] p-8">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-4">Thanh Thiện</h1>
              <p className="text-lg mb-6">Vận tải hành khách chất lượng cao</p>
              <button className="px-6 py-2 border border-white rounded-full hover:bg-white hover:text-[#00A6F4] transition">
                Tìm hiểu thêm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
