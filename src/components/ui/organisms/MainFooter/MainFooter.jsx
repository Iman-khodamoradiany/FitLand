import InfoFiltLand from "../../molecules/InfoFiltLand/InfoFiltLand"
import Symbol from "../../molecules/Symbol/Symbol"

function MainFooter() {
    return (
        <div className="flex justify-between items-end w-[90%] mx-auto" dir="rtl">
            <InfoFiltLand />
            <Symbol />
        </div>
    )
}
export default MainFooter