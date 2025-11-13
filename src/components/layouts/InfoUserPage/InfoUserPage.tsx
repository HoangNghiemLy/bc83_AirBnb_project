import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hook";
import ListBookedRoom from "./ListBookedRoom";
import {
  setIsModalEditOpenAction,
  setIsModalUpHinhOpenAction,
} from "../../../store/slices/infoUserSlice";
import ModalUpHinh from "./ModalUpHinh";
import { fetchInfoUserAction } from "../../../store/thunks/infoUserThunks";
import ModalEditInfoUser from "./ModalEditInfoUser";
import { App as AntdApp } from "antd";
import {
  setIsModalOpen,
  setModalContent,
} from "../../../store/slices/userSlice";
import { useTranslation } from "react-i18next";
import { CameraOutlined, EditOutlined, PhoneOutlined, UserOutlined, CalendarOutlined } from "@ant-design/icons";

export default function InfoUserPage() {
  const { message } = AntdApp.useApp();
  const idUser = useAppSelector((state) => state.userSlice.loginData?.user.id);
  const { infoUser } = useAppSelector((state) => state.infoUserSlice);
  const dispatch = useAppDispatch();
  const { themeMode } = useAppSelector((state) => state.darkModeSlice);
  const { t } = useTranslation();
  useEffect(() => {
    if (!idUser) {
      dispatch(setModalContent("login"));
      dispatch(setIsModalOpen(true));
      message.warning(t("message.warning.see-more"));
    } else {
      dispatch(fetchInfoUserAction(idUser));
    }
  }, [idUser, dispatch, message, t]);
  return (
    <div className={`${themeMode}`}>
      <div>
        {/* banner */}
        <div
          className="relative w-full flex items-center justify-center"
          style={{
            backgroundImage:
              "url(https://news.airbnb.com/wp-content/uploads/sites/4/2019/06/PJM020719Q202_Luxe_WanakaNZ_LivingRoom_0264-LightOn_R1.jpg?resize=2048,1365)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            height: "50vh",
          }}
        >
          <div className="flex justify-center  z-10">
            <h1 className="text-white text-2xl">
              {t("inforUser.title")}{" "}
              <span className="text-primary">{infoUser.name}</span>
            </h1>
          </div>
          <div
            className="absolute top-0 left-0 w-full h-full opacity-80  "
            style={{
              backgroundImage: "linear-gradient(195deg,#4c4c4c,#191919)",
            }}
          ></div>
        </div>
        {/* info */}
        <div className="container grid lg:flex gap-10 py-5">
          {/* info left */}
          <div
            className="block lg:sticky top-0 basis-1/4"
            style={{
              minHeight: "500px",
              maxHeight: "100vh",
            }}
          >
            <div className={`space-y-4 p-5 border-solid rounded-xl shadow-lg ${themeMode === "dark" ? "border-gray-700 bg-gray-800" : "border-gray-300 bg-white"}`}>
            {/* avatar with ring and shadow, camera button on hover */}
              <div className="relative group w-36 h-36 mx-auto">
                {infoUser.avatar ? (
                  <img
                    src={infoUser.avatar}
                    alt="avatar"
                    className="h-36 w-36 object-cover rounded-full ring-4 ring-primary ring-offset-2 shadow-xl"
                  />
                ) : (
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/6596/6596121.png"
                    alt=""
                    className="h-36 w-36 object-cover rounded-full ring-4 ring-primary ring-offset-2 shadow-xl"
                  />
                )}
                <button
                  className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => {
                    dispatch(setIsModalUpHinhOpenAction(true));
                  }}
                  aria-label="Change avatar"
                >
                  <span className="px-3 py-1 rounded-full bg-white/90 text-black text-sm font-medium flex items-center gap-2">
                    <CameraOutlined /> {t("inforUser.update")}
                  </span>
                </button>
              </div>

              {/* profile info fields */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-3">
                  <PhoneOutlined className="text-primary" />
                  <div className="flex-1">
                    <div className="text-gray-500">{t("inforUser.form.phone")}</div>
                    <div className="font-medium">{infoUser.phone || "-"}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <UserOutlined className="text-primary" />
                  <div className="flex-1">
                    <div className="text-gray-500">{t("inforUser.form.gender")}</div>
                    <div className="font-medium">
                      {infoUser.gender === true
                        ? t("inforUser.form.male")
                        : infoUser.gender === false
                        ? t("inforUser.form.female")
                        : typeof infoUser.gender === "string" && (infoUser.gender as string).length > 0
                        ? (infoUser.gender as string)
                        : "-"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CalendarOutlined className="text-primary" />
                  <div className="flex-1">
                    <div className="text-gray-500">{t("inforUser.form.birthday")}</div>
                    <div className="font-medium">{infoUser.birthday || "-"}</div>
                  </div>
                </div>
              </div>

              {/* Edit button with icon */}
              <div className="pt-2">
                <button
                  className="button-primary w-full flex items-center justify-center gap-2"
                  onClick={() => {
                    dispatch(setIsModalEditOpenAction(true));
                  }}
                >
                  <EditOutlined /> {t("inforUser.editProfile")}
                </button>
              </div>
            </div>
          </div>

          {/* info right */}
          <div className="basis-3/4 space-y-3 p-5">           
            {/* list phòng đã book */}
            <ListBookedRoom />
          </div>
        </div>
        {/* modal up avatar */}
        {idUser !== undefined && <ModalUpHinh idUser={idUser} />}
        {/* modal edit */}
        <ModalEditInfoUser />
      </div>
    </div>
  );
}
