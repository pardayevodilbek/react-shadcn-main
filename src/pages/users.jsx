import { DataTable } from "@/components/users/table"

const data = [
  { id: "a1b2c3d4", amount: 316, status: "success",    email: "ken99@example.com" },
  { id: "e5f6g7h8", amount: 242, status: "success",    email: "abe45@example.com" },
  { id: "i9j0k1l2", amount: 837, status: "processing", email: "monserrat44@example.com" },
  { id: "m3n4o5p6", amount: 874, status: "success",    email: "silas22@example.com" },
  { id: "q7r8s9t0", amount: 721, status: "failed",     email: "carmella@example.com" },
  { id: "u1v2w3x4", amount: 512, status: "success",    email: "jordan11@example.com" },
  { id: "y5z6a7b8", amount: 193, status: "pending",    email: "alex99@example.com" },
  { id: "c9d0e1f2", amount: 650, status: "processing", email: "diana88@example.com" },
  { id: "g3h4i5j6", amount: 430, status: "success",    email: "marcus77@example.com" },
  { id: "k7l8m9n0", amount: 990, status: "failed",     email: "olivia55@example.com" },
  { id: "o1p2q3r4", amount: 275, status: "success",    email: "noah33@example.com" },
  { id: "s5t6u7v8", amount: 810, status: "pending",    email: "emma21@example.com" },
  { id: "i9j0k1l2", amount: 837, status: "processing", email: "monserrat44@example.com" },
  { id: "m3n4o5p6", amount: 874, status: "success",    email: "silas22@example.com" },
  { id: "q7r8s9t0", amount: 721, status: "failed",     email: "carmella@example.com" },
  { id: "u1v2w3x4", amount: 512, status: "success",    email: "jordan11@example.com" },
  { id: "y5z6a7b8", amount: 193, status: "pending",    email: "alex99@example.com" },
  { id: "c9d0e1f2", amount: 650, status: "processing", email: "diana88@example.com" },
  { id: "g3h4i5j6", amount: 430, status: "success",    email: "marcus77@example.com" },
  { id: "k7l8m9n0", amount: 990, status: "failed",     email: "olivia55@example.com" },
  { id: "o1p2q3r4", amount: 275, status: "success",    email: "noah33@example.com" },
  { id: "s5t6u7v8", amount: 810, status: "pending",    email: "emma21@example.com" },
  { id: "i9j0k1l2", amount: 837, status: "processing", email: "monserrat44@example.com" },
  { id: "m3n4o5p6", amount: 874, status: "success",    email: "silas22@example.com" },
  { id: "q7r8s9t0", amount: 721, status: "failed",     email: "carmella@example.com" },
  { id: "u1v2w3x4", amount: 512, status: "success",    email: "jordan11@example.com" },
  { id: "y5z6a7b8", amount: 193, status: "pending",    email: "alex99@example.com" },
  { id: "c9d0e1f2", amount: 650, status: "processing", email: "diana88@example.com" },
  { id: "g3h4i5j6", amount: 430, status: "success",    email: "marcus77@example.com" },
  { id: "k7l8m9n0", amount: 990, status: "failed",     email: "olivia55@example.com" },
]

export const UsersPage = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Manage your users and their payment statuses.
        </p>
      </div>
      <DataTable data={data} />
    </div>
  )
}
