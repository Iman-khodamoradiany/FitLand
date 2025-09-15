import { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import './Pagination.css'

function Pagination({ data = [], setCurrentItems = () => { }, ShowItem = 2 }) {
    const [pageCount, setPageCount] = useState(0);
    const [itemOffset, setItemOffset] = useState(0);
    const itemsPerPage = ShowItem;

    useEffect(() => {
        const endOffset = itemOffset + itemsPerPage;
        const current = data.slice(itemOffset, endOffset);
        setCurrentItems(current);
        setPageCount(Math.ceil(data.length / itemsPerPage));
    }, [itemOffset, itemsPerPage, data]);
    const handlePageClick = (e) => {
        const newOffset = (e.selected * itemsPerPage) % data.length;
        setItemOffset(newOffset);
    };
    return (
        <div className="my-10">

            <ReactPaginate
                className="flex justify-center items-center h-[35px] dark:text-[#0b6393] rounded-md gap-5 BO text-[1.3vw]"
                breakLabel="..."
                nextLabel={<Button className={'scale-[1.5] w-[20px] flex justify-center items-center bg-[#EDEDED]  dark:bg-[#7d7b7b] rounded-lg p-1'}><Icon Icons={'leftArrow'} /></Button>}
                onPageChange={handlePageClick}
                pageRangeDisplayed={4}
                pageCount={pageCount}
                previousLabel={<Button className={'scale-[1.5] w-[20px] flex justify-center items-center bg-[#EDEDED]  dark:bg-[#7d7b7b] rounded-lg p-1'}><Icon Icons={'rightArrow'} /></Button>}
                renderOnZeroPageCount={null}
                containerClassName="flex gap-2 mt-4"
                pageClassName="px-3 py-1 "
                activeClassName="bg-[#3d3d3d] text-white"
            />
        </div>
    );
}

export default Pagination;
