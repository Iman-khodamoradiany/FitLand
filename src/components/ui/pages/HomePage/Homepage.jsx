/**
 * The `HomePage` function in this JavaScript React code fetches product data from the Redux store,
 * filters and displays various components like sliders, product listings, and images on the home page.
 * @returns The `HomePage` component is being returned. It includes various sections such as
 * `UnderHeader`, `NewwestProductO`, `PinkImageo`, `DiscountSliderM`, `VarzeshSlider`, `BikeO`,
 * `BestOfferSlider`, `BestsellingProductO`, `SoonComponentsO`, `TwoItemSlider`, and `OptionOrganisms`.
 * Each section is rendered with specific data
 */
import { useSelector } from "react-redux"
import DiscountSliderM from "../../molecules/DiscountSlider/DiscountSliderM"
import OptionOrganisms from "../../organisms/AptionOrganisms/OptionOrganisms"
import BestsellingProductO from "../../organisms/BestsellingProductO/BestsellingProductO"
import BikeO from "../../organisms/BikeO/BikeO"
import SoonComponentsO from "../../organisms/BikeO/SoonComponenetsO"
import NewwestProductO from "../../organisms/NewestProduct/NewwestProductO"
import PinkImageo from "../../organisms/PinkImage/PinkImageO"
import UnderHeader from "../../organisms/UnderHeader/UnderHeader"
import VarzeshSlider from "../../molecules/DiscountSlider/VarzeshSlider"
import { BestOfferSlider } from "../../molecules/DiscountSlider/BestOfferSlider"
import { TwoItemSlider } from "../../molecules/DiscountSlider/TwoItemSlider/TwoItemSlider"

function HomePage() {
    const data = useSelector(state => state.Products.Products)
    const filterProduct = data.filter(item => item.ViP == true || item.Offer !== undefined)

    return (
        <div>

            <div className="w-[85%] mx-auto justify-end items-end  flex flex-col   ">
                <div
                    className="w-[100%] py-6   " >
                    <UnderHeader />
                </div>
                <div
                    className="w-[100%] py-10   ">
                    <NewwestProductO />
                </div>

            </div>

            <div className="w-[100%] py-5">
                <PinkImageo />
            </div>

            <div className="w-[100%] mx-auto py-11">
                <DiscountSliderM Data={filterProduct.slice(1, 6)}  id={1}/>
            </div>

            <div className="w-[100%] mx-auto py-11">
                
                <VarzeshSlider Data={filterProduct.slice(6, 12)} id={1} />
            </div>

            <div className="w-[100%] mx-auto py-12">
                <BikeO />
            </div>

            <div className="w-[100%] mx-auto py-11">
                <BestOfferSlider Data={filterProduct.slice(12, 18)} id={1} />

            </div>

            <div className="w-[85%]  mx-auto  py-10 ">
                <BestsellingProductO />
            </div>

            <div className="w-[100%] mx-auto py-10">
                <SoonComponentsO />
            </div>

            <div className="w-[100%]  mx-auto py-11">
                <TwoItemSlider Data={filterProduct.slice(18, 22)} id={1} />

            </div>

            <div className="w-[100%]  mx-auto py-8">
                <OptionOrganisms />
            </div>

        </div>


    )
}
export default HomePage