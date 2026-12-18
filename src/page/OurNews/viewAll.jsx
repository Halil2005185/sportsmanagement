import NewsList from "../../components/NewsList/newsList"

function ViewAll() {
    return <section className="bg-[#121212] py-4">
        <div className="w-[90%] mx-auto flex flex-col gap-4 py-8">
            <NewsList />
        </div>
    </section>
}
export default ViewAll
