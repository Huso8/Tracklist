interface HeaderProps {
	onReset: () => void;
}

export default function Header({ onReset }: HeaderProps) {
	return (
		<div>
			<h1>Musicfun player</h1>
			<button onClick={onReset}>Сбросить выбор</button>
		</div>
	);
}
