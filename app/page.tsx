import Image from "next/image"

export default function HomePage() {
  return (
    <main className="bg-black text-white">
      <section className="p-10">
        <Image
          src="/images/Rayaru.jpg"
          alt="Photography"
          width={1200}
          height={800}
          className="rounded-2xl"
        />
      </section>
    </main>
  )
}