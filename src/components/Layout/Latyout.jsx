import Footer from "../ui/organisms/Footer/Footer"
import Header from "../ui/organisms/Header/Header"

function Layout({children}){
    return(
        <div>
          <div>
            <Header/>
          </div>
            <main>{children}</main>
            <Footer />
        </div>
    )
}
export default Layout