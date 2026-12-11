import { DeleteButton, SubmitButton } from "@/components/admin/delete-button";
import {
  AdminCard,
  AdminPageHeader,
  fieldClass,
  labelClass,
  primaryButtonClass,
} from "@/components/admin/admin-ui";
import { deleteBlockedTimeAction } from "@/app/admin/actions";
import {
  addBlockedTimeFormAction,
  saveHoursFormAction,
} from "@/app/admin/form-actions";
import { dayNames } from "@/data/salon";
import { getBlockedTimes, getBusinessHours, getSettings } from "@/lib/data/repository";
import { formatDateInZone, formatTimeInZone } from "@/lib/format";
import { format } from "date-fns";
import { utcToZonedDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminAvailabilityPage() {
  const [hours, blocked, settings] = await Promise.all([
    getBusinessHours(),
    getBlockedTimes(),
    getSettings(),
  ]);

  const todayKey = format(utcToZonedDate(new Date(), settings.timezone), "yyyy-MM-dd");

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Calendar rules"
        title="Availability"
        description="The working week that the booking engine reads, plus one-off blocked periods for holidays, personal time or salon closures."
      />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr] xl:items-start">
        <AdminCard
          title="Business hours"
          description={`Times are ${settings.timezone.replace("America/", "")}. Slots are generated between these hours and the next appointment.`}
        >
          <form action={saveHoursFormAction} className="space-y-2">
            {hours.map((hour) => (
              <div
                key={hour.dayOfWeek}
                className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-border py-2.5 last:border-0 sm:grid-cols-[7rem_1fr_1fr_auto]"
              >
                <p className="text-sm font-medium text-ink">
                  {dayNames[hour.dayOfWeek]}
                </p>
                <label className="sr-only" htmlFor={`opening-${hour.dayOfWeek}`}>
                  {dayNames[hour.dayOfWeek]} opening time
                </label>
                <input
                  id={`opening-${hour.dayOfWeek}`}
                  name={`opening-${hour.dayOfWeek}`}
                  type="time"
                  defaultValue={hour.openingTime}
                  className={fieldClass}
                />
                <label className="sr-only" htmlFor={`closing-${hour.dayOfWeek}`}>
                  {dayNames[hour.dayOfWeek]} closing time
                </label>
                <input
                  id={`closing-${hour.dayOfWeek}`}
                  name={`closing-${hour.dayOfWeek}`}
                  type="time"
                  defaultValue={hour.closingTime}
                  className={fieldClass}
                />
                <label className="flex items-center gap-1.5 whitespace-nowrap text-[0.68rem] text-ink-soft">
                  <input
                    type="checkbox"
                    name={`closed-${hour.dayOfWeek}`}
                    defaultChecked={hour.isClosed}
                    className="size-3.5 accent-[#a34b2a]"
                  />
                  Closed
                </label>
              </div>
            ))}
            <div className="flex justify-end pt-3">
              <SubmitButton className={primaryButtonClass} pendingLabel="Saving hours…">
                Save business hours
              </SubmitButton>
            </div>
          </form>
        </AdminCard>

        <div className="space-y-6">
          <AdminCard
            title="Block a period"
            description="Blocked times are hidden from customers and cannot be booked."
          >
            <form action={addBlockedTimeFormAction} className="grid gap-3">
              <div>
                <label className={labelClass} htmlFor="block-date">
                  Date
                </label>
                <input
                  id="block-date"
                  name="date"
                  type="date"
                  required
                  defaultValue={todayKey}
                  className={fieldClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass} htmlFor="block-start">
                    From
                  </label>
                  <input
                    id="block-start"
                    name="startTime"
                    type="time"
                    required
                    defaultValue="12:00"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="block-end">
                    To
                  </label>
                  <input
                    id="block-end"
                    name="endTime"
                    type="time"
                    required
                    defaultValue="13:00"
                    className={fieldClass}
                  />
                </div>
              </div>
              <div>
                <label className={labelClass} htmlFor="block-reason">
                  Reason (private)
                </label>
                <input
                  id="block-reason"
                  name="reason"
                  className={fieldClass}
                  placeholder="Holiday, training, personal"
                />
              </div>
              <div>
                <SubmitButton className={primaryButtonClass} pendingLabel="Blocking…">
                  Block this time
                </SubmitButton>
              </div>
            </form>
          </AdminCard>

          <AdminCard
            title="Blocked periods"
            description={`${blocked.length} saved. Only start and end times are ever exposed publicly.`}
          >
            {blocked.length === 0 ? (
              <p className="text-sm text-ink-soft">Nothing blocked right now.</p>
            ) : (
              <ul className="divide-y divide-border">
                {blocked.map((block) => (
                  <li
                    key={block.id}
                    className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-ink">
                        {formatDateInZone(block.startAt, settings.timezone)}
                      </p>
                      <p className="mt-0.5 text-[0.72rem] text-ink-soft">
                        {formatTimeInZone(block.startAt, settings.timezone)} –{" "}
                        {formatTimeInZone(block.endAt, settings.timezone)}
                        {block.reason ? ` · ${block.reason}` : ""}
                      </p>
                    </div>
                    <DeleteButton
                      action={deleteBlockedTimeAction}
                      id={block.id}
                      label="Remove"
                      confirmText="Remove this blocked period?"
                    />
                  </li>
                ))}
              </ul>
            )}
          </AdminCard>
        </div>
      </div>
    </div>
  );
}
