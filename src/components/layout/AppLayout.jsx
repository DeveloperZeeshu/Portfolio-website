import { useNavigation, Outlet } from "react-router-dom"
import { Header } from './Header'
import { HamburgerTab } from "../HamburgerTab";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const AppLayout = () => {
    const navigation = useNavigation();
    const {isHamOpen} = useContext(AppContext);

    if (navigation.state === 'loading')
        return <Loading />;

    return (
        <>
                <Header />
                <Outlet />
                {/* <Footer /> */}
        </>
    )
}

export default AppLayout;
