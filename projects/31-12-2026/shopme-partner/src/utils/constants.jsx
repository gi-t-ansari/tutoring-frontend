import { MdSpaceDashboard, MdOutlineSpaceDashboard } from "react-icons/md";
import { RiProductHuntLine, RiProductHuntFill } from "react-icons/ri";
import { BsPeopleFill, BsPeople } from "react-icons/bs";
import { HiOutlineCurrencyRupee, HiCurrencyRupee } from "react-icons/hi";
import {
  IoIosInformationCircleOutline,
  IoIosInformationCircle,
} from "react-icons/io";
import { MdPrivacyTip, MdOutlinePrivacyTip } from "react-icons/md";
import { FaRegQuestionCircle, FaQuestionCircle } from "react-icons/fa";
import { FaRegUserCircle, FaUserCircle } from "react-icons/fa";
import { IoMdNotificationsOutline, IoMdNotifications } from "react-icons/io";
import {
  HiOutlineClipboardDocumentList,
  HiClipboardDocumentList,
} from "react-icons/hi2";
import {
  MdOutlinePermContactCalendar,
  MdPermContactCalendar,
} from "react-icons/md";

export const SIDEBAR_OPTIONS = [
  {
    label: "Dashboard",
    url: "/",
    icon: MdOutlineSpaceDashboard,
    selectedIcon: MdSpaceDashboard,
  },
  {
    label: "Products",
    url: "/products",
    icon: RiProductHuntLine,
    selectedIcon: RiProductHuntFill,
  },
  {
    label: "Team Mgmt.",
    url: "/team-mgmt",
    icon: BsPeople,
    selectedIcon: BsPeopleFill,
  },
  {
    label: "Transactions",
    url: "/transactions",
    icon: HiOutlineCurrencyRupee,
    selectedIcon: HiCurrencyRupee,
  },
  {
    label: "Notifications",
    url: "/notifications",
    icon: IoMdNotificationsOutline,
    selectedIcon: IoMdNotifications,
  },
  {
    label: "About Us",
    url: "/about",
    icon: IoIosInformationCircleOutline,
    selectedIcon: IoIosInformationCircle,
  },
  {
    label: "Privacy Policy",
    url: "/privacy",
    icon: MdOutlinePrivacyTip,
    selectedIcon: MdPrivacyTip,
  },
  {
    label: "Terms & Conditions",
    url: "/terms",
    icon: HiOutlineClipboardDocumentList,
    selectedIcon: HiClipboardDocumentList,
  },
  {
    label: "FAQs",
    url: "/faqs",
    icon: FaRegQuestionCircle,
    selectedIcon: FaQuestionCircle,
  },
  {
    label: "Contact Admin",
    url: "/contact-admin",
    icon: MdOutlinePermContactCalendar,
    selectedIcon: MdPermContactCalendar,
  },
  {
    label: "Profile",
    url: "/profile",
    icon: FaRegUserCircle,
    selectedIcon: FaUserCircle,
  },
];

export const BASE_URL = __APP_CONFIG__.BASE_URL;
export const MOCK_API_KEY = __APP_CONFIG__.MOCK_API_KEY;

export const API = {
  SIGNIN: `${BASE_URL}signin`,
  SIGNUP: `${BASE_URL}signup`,
  CHECK_EXISTING_USER: `${BASE_URL}check-existing-user`,
  DELETE_ACCOUNT: `${BASE_URL}delete-account`,
};
