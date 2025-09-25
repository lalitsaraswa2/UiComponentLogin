
import { useState } from 'react';
import { InputField } from './componets/inputField/InputField';

const App: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');

  // Simple email validation
  const isEmailInvalid = email !== '' && !email.includes('@');

  const handleLogin = () => {
    if (!username || !password) {
      alert('Please enter username and password');
      return;
    }

    alert(`Logging in with:\nUsername: ${username}\nPassword: ${password}\nEmail: ${email}`);

    // Login के बाद input fields खाली करना
    setUsername('');
    setPassword('');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md space-y-4">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 text-center">
          Login Form Demo
        </h2>

        {/* Username field */}
        <InputField
          label="Username"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          helperText="This is helper text"
          showClearButton
          variant="outlined"
          size="md"
        />

        {/* Password field */}
        <InputField
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          showPasswordToggle
          variant="outlined"
          size="md"
        />

        {/* Email field with validation */}
        <InputField
          label="Email"
          placeholder="you@domain.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          invalid={isEmailInvalid}
          errorMessage={isEmailInvalid ? 'Invalid email address' : ''}
          variant="outlined"
          size="md"
        />

        {/* Loading example */}
        <InputField
          label="Loading field"
          placeholder="Please wait..."
          value=""
          onChange={() => {}}
          loading
          variant="filled"
          size="md"
        />

        {/* Login button */}
        <button
          type="button" // refresh रोकने के लिए
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default App;
