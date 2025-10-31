import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../../api/authService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if(password.length < 6){
      setError("Şifre en az 6 karakter olmalıdır.");
      return;
    }

    try {
      await registerUser({ email, password });
      setSuccess('Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.response?.data || 'Kayıt sırasında bir hata oluştu.';
      setError(errorMessage);
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      {/* Formun ana kutusuna karanlık mod stilleri eklendi */}
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 shadow-xl rounded-lg px-8 pt-6 pb-8 mb-4">
        {/* Başlık rengi güncellendi */}
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-gray-100">Kayıt Ol</h2>
        
        {/* Hata ve başarı mesajları için stiller */}
        {error && <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">{error}</p>}
        {success && <p className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4">{success}</p>}
        
        <Input label="Email" id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input label="Şifre" id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        
        <div className="flex flex-col items-center justify-between">
          <Button type="submit" className="w-full">
            Kayıt Ol
          </Button>
          <Link to="/login" className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800 mt-4">
            Zaten bir hesabınız var mı? Giriş Yap
          </Link>
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;