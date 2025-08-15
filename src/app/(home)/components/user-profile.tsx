import useUserStore from "@/store/user";

export default function UserProfile() {
  const store = useUserStore();

  return (
    <div className="p-4">
      {/* <div>
        <h2 className="text-lg font-semibold">User Profile</h2>
        <p>User ID: {user?.id}</p>
        <p>Device ID: {user?.deviceId}</p>
      </div> */}
    </div>
  );
}
