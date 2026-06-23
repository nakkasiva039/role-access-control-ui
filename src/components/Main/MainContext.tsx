import Breadcrumb from "../Main/Breadcrumb";
import SearchCard from "../Main/SearchCard";

export default function MainContext() {
    return(
        <div className="flex-1 bg-[#F5F7FB] P-6">
            <Breadcrumb />
            <SearchCard />
        </div>
    )
}