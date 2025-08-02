import DashboardView from "@/views/DashboardView.vue"
import BookView from "@/views/Books/BookView.vue"
import MemberView from "@/views/Members/MemberView.vue"

const routes = [
    {
        name: "Dashboard",
        path: "/",
        component: DashboardView
    },
    {
        name: "Book",
        path: "/book",
        component: BookView
    },
    {
        name: "Member",
        path: "/member",
        component: MemberView
    }
]

export default routes