'use client'

// Layout.js
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const NotificationLayout = ({ children }:{children: React.ReactNode}) => (
  <div>
    {children}
    <ToastContainer position="bottom-right" />
  </div>
);

export default NotificationLayout;
