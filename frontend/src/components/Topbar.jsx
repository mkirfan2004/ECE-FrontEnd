export default function Topbar() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <div className="h-16 bg-white shadow px-6 flex items-center justify-between">

      <h2 className="text-xl font-semibold">
        Customer Dashboard
      </h2>

      <div>
        <p className="font-medium">
          {user?.name}
        </p>

        <p className="text-sm text-gray-500">
          {user?.role}
        </p>
      </div>

    </div>
  );
}