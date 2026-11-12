import type { ReactNode } from "react";
import styles from './VerticalColumns.module.scss';

type VerticalColumnsProps = {
	children: [ReactNode, ReactNode];
}

export const VerticalColumns = ({children}: VerticalColumnsProps) => {
	const [mainColumn, asideColumn] = children;
	
	return (
		<div className={styles.wrapper}>
			<div className={styles.mainColumn}>{mainColumn}</div>
			<div className={styles.asideColumn}>{asideColumn}</div>
		</div>
	)
}