import CommunicationList from "../../molecules/CommunicationList/CommunicationList";
import ContactUs from "../../molecules/Contact us/ContactUs";

function HeaderFooter() {
    return (
        <div className="w-[90%] mx-auto  text-white flex justify-between items-end h-[200px]">
            <ContactUs />
            <CommunicationList />
        </div>
    )
}

export default HeaderFooter;