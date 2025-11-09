import ProfilePhoto from "~/assets/profile-stock-photo.jpg";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import Badge from "@mui/material/Badge";

export default function AppHeader() {
  return (
    <header className="sticky top-0 flex w-full bg-white border-gray-200 z-99999 md:border-b py-2 px-8 justify-end place-items-center">
      <div className="p-4 rounded-full flex items-center justify-center text-gray-500 text-sm gap-2 hover:bg-gray-100 cursor-pointer">
        <Badge variant="dot" color="secondary">
          <NotificationsOutlinedIcon className=" w-10 h-10" />
        </Badge>
      </div>
      <div className="p-4 py-2 rounded-full flex items-center text-sm gap-2 hover:bg-gray-100 cursor-pointer">
        <div
          className="rounded-full w-10 h-10 bg-no-repeat bg-center"
          style={{
            backgroundImage: `url(${ProfilePhoto})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        ></div>
        <div className="flex items-center text-sm gap-1 text-gray-600">
          <div>User Name</div>
          <KeyboardArrowDownOutlinedIcon />
        </div>
      </div>
    </header>
  );
}
