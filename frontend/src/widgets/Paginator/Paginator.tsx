import * as React from "react";
import ReactPaginate from "react-paginate";
import styles from "./Paginator.module.scss";

interface PaginatorProps {
	onPageChange: (page: number) => void;
	pageRangeDisplayed: number;
	pageCount: number;
}


export const Paginator = ({
	onPageChange,
	pageRangeDisplayed,
	pageCount
}: PaginatorProps) => {

	const handlePageChange = React.useCallback((selectedItem: { selected: number }) => {
		onPageChange(selectedItem.selected);
	}, [onPageChange]);

	return (

		<ReactPaginate
			class名称={styles.pagination}
			breakLabel="..."
			nextLabel="Next"
			containerClass名称={styles.container}
			previousClass名称={styles.previous}
			nextClass名称={styles.next}
			pageClass名称={styles.page}
			activeClass名称={styles.active}
			breakClass名称={styles.break}
			onPageChange={handlePageChange}
			pageRangeDisplayed={pageRangeDisplayed}
			pageCount={pageCount}
			previousLabel="Previous"
			renderOnZeroPageCount={null}
		/>
	);
};
