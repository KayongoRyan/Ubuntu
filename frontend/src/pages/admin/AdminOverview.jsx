import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  CircleDollarSign,
  Home,
  MessageSquare,
  TrendingUp,
  Users,
} from "lucide-react";
import RevenueChart from "../../components/admin/RevenueChart.jsx";
import {
  Avatar,
  Card,
  CardHeader,
  PageHeader,
  StatCard,
  StatusBadge,
} from "../../components/admin/AdminUI.jsx";
import { useAdminData } from "../../context/AdminDataContext.jsx";
import { revenueSeries } from "../../data/admin.js";
import { formatDate, formatPrice } from "../../lib/format.js";
import { useDocumentTitle } from "../../lib/useDocumentTitle.js";

function relativeTime(value) {
  const date = new Date(value);
  const diff = Date.now() - date.getTime();
  const minutes = Math.round(diff / 60000);
  if (minutes < 60) return `${Math.max(minutes, 1)}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

export default function AdminOverview() {
  useDocumentTitle("Admin overview");
  const { bookings, properties, guests, messages, activity } = useAdminData();

  const activeBookings = bookings.filter((booking) =>
    ["Pending", "Confirmed"].includes(booking.status),
  ).length;
  const completedRevenue = bookings
    .filter((booking) => booking.status === "Completed")
    .reduce((sum, booking) => sum + booking.total, 0);
  const occupancy =
    properties.length > 0
      ? Math.round(
          properties.reduce((sum, property) => sum + (property.occupancy || 0), 0) /
            properties.length,
        )
      : 0;
  const unread = messages.filter((message) => !message.read).length;

  const recentBookings = [...bookings]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);
  const recentMessages = [...messages]
    .sort((a, b) => {
      const aAt = a.thread.at(-1)?.at ?? "";
      const bAt = b.thread.at(-1)?.at ?? "";
      return new Date(bAt) - new Date(aAt);
    })
    .slice(0, 4);

  const guestById = Object.fromEntries(guests.map((guest) => [guest.id, guest]));
  const propertyById = Object.fromEntries(
    properties.map((property) => [property.id, property]),
  );

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="Good morning, Amani"
        description="Here’s what’s happening across Ubuntu Stays today."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active bookings"
          value={activeBookings}
          helper="pending & confirmed"
          trend="+8%"
          icon={CalendarDays}
          tone="bg-[#efe5d4] text-[#7b5825]"
        />
        <StatCard
          label="Revenue"
          value={formatPrice(completedRevenue)}
          helper="completed bookings"
          trend="+12%"
          icon={CircleDollarSign}
          tone="bg-[#e4ece4] text-[#496149]"
        />
        <StatCard
          label="Occupancy"
          value={`${occupancy}%`}
          helper="across all stays"
          trend="+3%"
          icon={TrendingUp}
          tone="bg-[#e3e9eb] text-[#496066]"
        />
        <StatCard
          label="Messages"
          value={unread}
          helper="awaiting reply"
          icon={MessageSquare}
          tone="bg-[#f0dfd8] text-[#7b4632]"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Card className="p-5 sm:p-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-[17px] font-bold text-[2d2d2d]">
                Revenue
              </h2>
              <p className="mt-1 text-[11.5px] text-[rgb(45 45 45 / 0.55)]">
                Booking income across the portfolio
              </p>
            </div>
            <div className="rounded-full bg-[f1ede6] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[rgb(45 45 45 / 0.6)]">
              {properties.length} stays
            </div>
          </div>
          <RevenueChart data={revenueSeries} />
        </Card>

        <Card>
          <CardHeader
            title="Recent activity"
            description="Latest updates from the workspace"
          />
          <ul className="divide-y divide-[e7e1d5]">
            {activity.slice(0, 6).map((item) => (
              <li key={item.id} className="flex gap-3 px-5 py-4 sm:px-6">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[8b4513]" />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-forest">
                    {item.title}
                  </p>
                  <p className="mt-0.5 truncate text-[12px] text-[rgb(45 45 45 / 0.55)]">
                    {item.description}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] text-[rgb(45 45 45 / 0.4)]">
                  {relativeTime(item.at)}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Card className="overflow-hidden">
          <CardHeader
            title="Recent bookings"
            description="Newest reservations across all stays"
            action={
              <Link
                to="/admin/bookings"
                className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[8b4513] hover:text-[#6f3610]"
              >
                View all <ArrowRight size={13} />
              </Link>
            }
          />
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr className="border-b border-[e7e1d5] text-[10px] font-semibold uppercase tracking-[0.14em] text-[rgb(45 45 45 / 0.45)]">
                  <th className="px-5 py-3 sm:px-6">Guest</th>
                  <th className="px-4 py-3">Stay</th>
                  <th className="px-4 py-3">Dates</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-5 py-3 sm:px-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[e7e1d5]">
                {recentBookings.map((booking) => {
                  const guest = guestById[booking.guestId];
                  const property = propertyById[booking.stayId];
                  return (
                    <tr key={booking.id} className="text-[13px]">
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="flex items-center gap-3">
                          <Avatar name={guest?.name} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate font-medium text-forest">
                              {guest?.name ?? "Guest"}
                            </p>
                            <p className="text-[11px] text-[rgb(45 45 45 / 0.4)]">{booking.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-[rgb(45 45 45 / 0.7)]">
                        <span className="block max-w-[180px] truncate">
                          {property?.name ?? "Stay"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-[rgb(45 45 45 / 0.7)]">
                        {formatDate(booking.checkIn)} – {formatDate(booking.checkOut)}
                      </td>
                      <td className="px-4 py-3.5 font-medium text-forest">
                        {formatPrice(booking.total)}
                      </td>
                      <td className="px-5 py-3.5 sm:px-6">
                        <StatusBadge status={booking.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Inbox"
            description="Messages that need attention"
            action={
              <Link
                to="/admin/messages"
                className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[8b4513] hover:text-[#6f3610]"
              >
                Open <ArrowRight size={13} />
              </Link>
            }
          />
          <ul className="divide-y divide-[e7e1d5]">
            {recentMessages.map((message) => {
              const guest = guestById[message.guestId];
              const last = message.thread.at(-1);
              return (
                <li key={message.id}>
                  <Link
                    to={`/admin/messages?thread=${message.id}`}
                    className="flex gap-3 px-5 py-4 transition hover:bg-[f9f7f2] sm:px-6"
                  >
                    <Avatar name={guest?.name} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-[13px] font-medium text-forest">
                          {guest?.name}
                        </p>
                        {!message.read ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-[8b4513]" />
                        ) : null}
                      </div>
                      <p className="truncate text-[12px] text-[rgb(45 45 45 / 0.7)]">
                        {message.subject}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-[rgb(45 45 45 / 0.4)]">
                        {last?.body}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-[e7e1d5] px-5 py-4 text-[11px] text-[rgb(45 45 45 / 0.55)] sm:px-6">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5"><Users size={13} /> {guests.length} guests</span>
              <span className="inline-flex items-center gap-1.5"><Home size={13} /> {properties.length} stays</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
