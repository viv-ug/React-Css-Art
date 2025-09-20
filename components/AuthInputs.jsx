import { useState } from 'react';
import { styled } from 'styled-components';
import CustomInput from './Input';

// ✅ Define Label with styled-components
const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 0.25rem;
  color: ${(props) => (props.$invalid ? '#b91c1c' : '#1f2937')};
`;

const ControlContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const Button = styled.button`
  padding: 1rem 2rem;
  font-weight: 600;
  text-transform: uppercase;
  border-radius: 0.25rem;
  color: #1f2937;
  background-color: #f0b322;
  border-radius: 6px;
  border: none;

  &:hover {
    background-color: #f0920e;
  }
`;

export default function AuthInputs() {
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(identifier, value) {
    if (identifier === 'email') {
      setEnteredEmail(value);
    } else {
      setEnteredPassword(value);
    }
  }

  function handleLogin() {
    setSubmitted(true);
  }

  const emailNotValid = submitted && !enteredEmail.includes('@');
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;

  return (
    <div id="auth-inputs">
      <div className="controls">
        {/* Email */}
        <ControlContainer>
          <Label $invalid={emailNotValid}>Email</Label>
          <CustomInput
            $invalid={emailNotValid}
            type="email"
            onChange={(event) => handleInputChange('email', event.target.value)}
          />
          {emailNotValid && <p className="error">Please enter a valid email.</p>}
        </ControlContainer>

        {/* Password */}
        <ControlContainer>
          <Label $invalid={passwordNotValid}>Password</Label>
          <CustomInput
            $invalid={passwordNotValid}
            type="password"
            onChange={(event) =>
              handleInputChange('password', event.target.value)
            }
          />
          {passwordNotValid && (
            <p className="error">Password must be at least 6 characters.</p>
          )}
        </ControlContainer>
      </div>

      <div className="actions">
        <button type="button" className="text-button">
          Create a new account
        </button>
        <Button onClick={handleLogin}>Sign In</Button>
      </div>
    </div>
  );
}
