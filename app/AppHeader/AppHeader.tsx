import ProfilePhoto from "~/assets/profile-stock-photo.jpg";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";
import { Form, useNavigate } from "react-router";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import MiscellaneousServicesOutlinedIcon from "@mui/icons-material/MiscellaneousServicesOutlined";
import { Divider } from "@mui/material";
import { useUserContext } from "~/context";

export default function AppHeader() {
  const user = useUserContext();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (anchorEl) {
      setAnchorEl(null);
    } else {
      setAnchorEl(event.currentTarget);
    }
  };
  const handleClose = (route: string) => {
    setAnchorEl(null);
    navigate(route);
  };

  const menuItemClasses = `rounded-lg p-2 flex items-center gap-2 text-sm w-full cursor-pointer text-gray-600 hover:text-gray-700 hover:bg-gray-100`;

  return (
    <header className="sticky top-0 flex w-full bg-white border-gray-200 z-1 md:border-b py-2 px-8 justify-between items-center">
      <div>
        <div id="headerPortal"></div>
      </div>
      <div className="flex items-center">
        <div className="p-4 rounded-full flex items-center justify-center text-gray-500 text-sm gap-2 hover:bg-gray-100 cursor-pointer">
          <Badge variant="dot" color="secondary">
            <NotificationsOutlinedIcon className=" w-10 h-10" />
          </Badge>
        </div>
        <div
          className="p-4 py-2 rounded-full flex items-center text-sm gap-2 hover:bg-gray-100 cursor-pointer"
          onClick={handleClick}
        >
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
            <div>{user?.email}</div>
            <KeyboardArrowDownOutlinedIcon />
          </div>
        </div>
        <Menu
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          slotProps={{
            paper: {
              sx: { minWidth: 170 },
            },
          }}
        >
          <MenuItem onClick={() => handleClose("/user-settings")}>
            <div className={menuItemClasses}>
              <AccountCircleOutlinedIcon />
              Settings
            </div>
          </MenuItem>
          <MenuItem onClick={() => handleClose("/admin-settings")}>
            <div className={menuItemClasses}>
              <MiscellaneousServicesOutlinedIcon />
              Admin
            </div>
          </MenuItem>
          <Divider />
          <MenuItem>
            <Form method="post" action="/logout">
              <button type="submit" className={menuItemClasses}>
                <LogoutOutlinedIcon />
                Logout
              </button>
            </Form>
          </MenuItem>
        </Menu>
      </div>
    </header>
  );
}
