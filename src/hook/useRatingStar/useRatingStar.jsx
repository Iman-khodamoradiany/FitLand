import Icon from "../../components/ui/atoms/Icon/Icon";

function useRatingStar( Ratint = 0 ) {
    const Liststars = []
    for (let i = 0; i < 5; i++) {
        if(Ratint > 0){
            Liststars.push("ActiveStar")
        }else{
            Liststars.push("Star")
        }
        Ratint --
    }
    return Liststars
}

export default useRatingStar;