import Header from "../ui/organisms/Header/Header"

function Layout({children}){
    return(
        <div>
          <div>
            <Header/>
          </div>
            <main>{children}</main>
            <footer></footer>
        </div>
    )
}
export default Layout