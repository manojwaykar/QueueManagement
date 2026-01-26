import { io } from "socket.io-client";

const socket = io("https://queue-management-two.vercel.app");

export default socket;
