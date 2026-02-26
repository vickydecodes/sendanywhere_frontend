/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */


import { useContext, createContext, useState, useEffect } from "react";
import { getRequest, postRequest } from "../utils/ApiService";
import { toast } from "react-toastify";
import Loading from "../pages/components/Loading/Loading";
import { useNavigate } from "react-router-dom";


const ApiContext = createContext();

export function useApi() {
  return useContext(ApiContext);
}

export function ApiProvider({ children }) {

  const port = import.meta.env.VITE_FRONTEND_PORT;
  const uploadUrl = import.meta.env.VITE_UPLOAD_URL;
  const receiveUrl = import.meta.env.VITE_RECEIVE_URL;
  const downloadUrl = import.meta.env.VITE_DOWNLOAD_URL
  const loginUrl = `${port}/login`;
  const registerUrl = `${port}/register`;

  const navigate = useNavigate()

  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  const [code, setCode] = useState(null);
  const [formData, setFormData] = useState({
    file: null,
  });

  const [receiveData, setReceiveData] = useState({
    code: "",
  });

  const [file, setFile] = useState({
    fileUrl: "",
    originalName: "",
  });

  let name = formData.file?.name || "";


  useEffect(() => {
    const validateToken = async () => {
      const storedToken = localStorage.getItem("token");
      if (!storedToken) return;

      try {
        const res = await getRequest(`${port}/me`);
        setUser(res.username);
        setToken(storedToken);
      } catch (err) {
        localStorage.removeItem("token");
        setUser(null);
        setToken(null);
      }
    };

    validateToken();
  }, []);



  const handleReceiveFile = (e) => {
    e.preventDefault();
    if (!receiveData.code) {
      toast.error("Please enter a code to receive the file.");
      return;
    }
    receiveFile(receiveData.code);
  };


  const handleDownload = () => {
    if (!file.fileUrl) {
      toast.error("File not ready");
      return;
    }

    window.open(`${port}${file.fileUrl}`);
  };

  const handleInput = (e) => {
    const value = e.target.value;
    setReceiveData((prev) => ({
      ...prev,
      code: value,
    }));
  };

  const clearData = () => {
    setFormData({ file: null });
    setCode("")
    setReceiveData({ code: '' })
    setFile({ fileUrl: '', originalName: '' })
  };


  const fetchMyShares = async () => {
  try {
    const res = await getRequest(`${port}/my-shares`);
    return res;
  } catch (err) {
    toast.error("Failed to load shares");
    return [];
  }
};

  const register = async (username, password) => {
    setLoading(true);
    try {
      const res = await postRequest(registerUrl, {
        username,
        password,
      });

      toast.success("Registered successfully");
      navigate("/app");
      localStorage.setItem("token", res.access_token);
      setToken(res.access_token);
      return res;
    } catch (e) {
      toast.error(e.response?.data?.detail || "Registration failed");
    } finally {
      setLoading(false);
    }
  };


  const login = async (username, password) => {
    setLoading(true);
    try {
      const res = await postRequest(loginUrl, {
        username,
        password,
      });

      if (res.access_token) {
        localStorage.setItem("token", res.access_token);
        setToken(res.access_token);
        setUser(username);
        toast.success("Login successful");
        navigate("/app");
      } else {
        toast.error("Invalid credentials");
      }
    } catch (e) {
      toast.error(e.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    toast.success("Logged out");
    navigate("/")
  };



  const handleCopy = () => {
    try {
      if (code) {
        navigator.clipboard.writeText(code);
        toast.success('Code copied!.')
      }
    } catch (e) {
      toast.error('Cannot copy code.')
    }

  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({
      ...prev,
      file: file,
    }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.file) {
      toast.error("Please select a file to send.");
      return;
    }
    sendFile(formData);
  };



  const sendFile = async (data) => {
    if (!token) {
      toast.error("Please login first");
      return;
    }

    setLoading(true);
    try {
      const form = new FormData();
      form.append("file", data.file);

      const res = await postRequest(uploadUrl, form, token);
      setCode(res.code);
    } catch (e) {
      toast.error(e.response?.data?.detail || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const receiveFile = async (receivedcode) => {
    setLoading(true);
    try {
      const res = await getRequest(`${port}/share/${receivedcode}`);
      setFile(res);
    } catch (error) {
      toast.error(error.response?.data?.detail || "File not found.");
    } finally {
      setLoading(false);
    }
  };

  const value = {
    sendFile,
    receiveFile,
    register,
    login,
    logout,
    user,
    token,
    code,
    file,
    setCode,
    name,
    formData,
    handleFileInput,
    handleSubmit,
    clearData,
    handleInput,
    handleDownload,
    handleReceiveFile,
    handleCopy,
    fetchMyShares
  };



  return (
    <ApiContext.Provider value={value}>
      {loading ? <Loading /> : children}
    </ApiContext.Provider>
  );
}
