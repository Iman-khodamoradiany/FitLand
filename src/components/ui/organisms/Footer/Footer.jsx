import { useState } from "react"
import { Contact_Information } from "../../../../core/array/Contact_Information"
import { IconList } from "../../../../core/array/IconList"
import { PopularList } from "../../../../core/array/PopularList"
import { Services } from "../../../../core/array/Services"
import { Shopping } from "../../../../core/array/Shopping"
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import Input from "../../atoms/Input/Input"
import P from "../../atoms/Text/P"
import InfoList from "../../molecules/InfoList/InfoList"
import Navbar from "../../molecules/Navbar"
import NewSletter from "../../molecules/Newsletter/NewSletter"
import ContactUs from "../../molecules/Contact us/ContactUs"
import CommunicationList from "../../molecules/CommunicationList/CommunicationList"
import HeaderFooter from "../HeaderFooter/HeaderFooter"
import InfoFiltLand from "../../molecules/InfoFiltLand/InfoFiltLand"
import Symbol from "../../molecules/Symbol/Symbol"
import MainFooter from "../MainFooter/MainFooter"

function Footer() {
    return (
        <footer className="bg-[#021526] pt-20 flex justify-between items-start flex-col gap-20">
            <HeaderFooter />
            <MainFooter />
            <div className="w-full flex justify-center flex-col gap-4 py-3 text-[#ADADAD] text-[1vw]">
                <div className="w-full h-[2px] bg-[#CBCBCB]"></div>
                <div className="flex justify-between items-center w-[90%] mx-auto">
                    <div className="flex justify-start items-center gap-2">
                        <P>طراحی شده توسط گروه 8 دوره طراحی رابط کاربری احسان عزتی</P>
                        <Icon Icons={'House'} />
                    </div>
                    <div className="flex justify-start items-center gap-2">
                        <P>تمامی حقوق مادی و معنوی این وب‌سایت برای مجموعه فیت‌لند محفوظ می‌باشد.</P>
                        <Icon Icons={'shield'} />
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default Footer