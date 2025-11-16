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
import Footerfooter from "../footerFooter/footerFooter"

function Footer() {
    return (
        <footer className="bg-[#021526] pt-20 flex justify-between items-start flex-col gap-20">
            <HeaderFooter />
            <MainFooter />
            <Footerfooter />
        </footer>
    )
}

export default Footer