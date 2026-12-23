import { followUpProtocol } from '@/data/content'

/**
 * The follow-up schedule laid out like a timetable.
 * A real <table> on wider screens; stacked rows on phones.
 */
export function FollowUpTimetable() {
  return (
    <div className="border-y border-ink">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">CarePath follow-up schedule for each family</caption>
        <thead className="hidden border-b border-ink sm:table-header-group">
          <tr>
            <th scope="col" className="w-40 py-3 pr-5 text-base font-bold text-muted-foreground">
              When
            </th>
            <th scope="col" className="py-3 text-base font-bold text-muted-foreground">
              What happens
            </th>
          </tr>
        </thead>
        <tbody>
          {followUpProtocol.map((step, i) => (
            <tr key={step.title} className="block border-t border-rule first:border-t-0 sm:table-row sm:first:border-t">
              <th
                scope="row"
                className="block pb-1 pt-5 align-top font-serif text-2xl font-semibold text-rubric sm:table-cell sm:py-5 sm:pr-5"
              >
                {step.when}
              </th>
              <td className="block pb-5 pt-1 sm:table-cell sm:py-5">
                <p className="text-lg font-bold text-ink">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </p>
                <p className="mt-1 max-w-2xl text-muted-foreground">{step.body}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
