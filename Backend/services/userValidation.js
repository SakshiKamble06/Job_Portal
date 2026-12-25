
const validateUser = (name, email, password, phone, role) => {
  // Check required fields
  if (!name || !email || !password) {
    return {
      valid: false,
      message: "Name, email and password are required",
    };
  }

  // Validate name
  if (name.trim().length < 3) {
    return {
      valid: false,
      message: "Name must contain at least 3 characters",
    };
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return {
      valid: false,
      message: "Please enter a valid email address",
    };
  }

  // Validate password
  if (password.length < 6) {
    return {
      valid: false,
      message: "Password must contain at least 6 characters",
    };
  }

  // Validate phone (optional)
  if (phone && !/^[0-9]{10}$/.test(phone)) {
    return {
      valid: false,
      message: "Phone number must contain exactly 10 digits",
    };
  }

  // Validate role
  const allowedRoles = ["JobSeeker", "Employer"];

  if (role && !allowedRoles.includes(role)) {
    return {
      valid: false,
      message: "Invalid role selected",
    };
  }

  return {
    valid: true,
    message: "User validation successful",
  };
};

module.exports = validateUser;
