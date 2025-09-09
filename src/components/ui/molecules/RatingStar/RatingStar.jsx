import Icon from "../../atoms/Icon/Icon"

function RatingStar({Ratint = 0 ,}) {
    const Liststars = []
    for (let i = 0; i < 5; i++) {
        if(Ratint > 0){
            Liststars.push("ActiveStar")
        }else{
            Liststars.push("Star")
        }
        Ratint --
    }
    return (
        Liststars.reverse().map((item) => (
            <Icon Icons={item} />
        ))
    )
}

export default RatingStar;