function Hello(props: { name: string }) {
  return <p>Bonjour {props.name}</p>;
}

export default function MyFirstPage() {
  return <Hello name="Emma"></Hello>;
}
