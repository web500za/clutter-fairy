import { cn } from '@/lib/utils'

const MESCHAC_AVATAR = 'https://avatars.githubusercontent.com/u/47919550?v=4'
const BERNARD_AVATAR = 'https://avatars.githubusercontent.com/u/31113941?v=4'
const THEO_AVATAR = 'https://avatars.githubusercontent.com/u/68236786?v=4'
const GLODIE_AVATAR = 'https://avatars.githubusercontent.com/u/99137927?v=4'

export const Table = ({ className }: { className?: string }) => {
    const projects = [
        {
            id: 1,
            date: '11/15/2024',
            status: 'Completed',
            statusVariant: 'success',
            name: 'Sarah M.',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2d4e047?w=120&h=120&fit=crop&crop=face',
            service: 'Full Home',
        },
        {
            id: 2,
            date: '11/08/2024',
            status: 'In Progress',
            statusVariant: 'warning',
            name: 'Lisa K.',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face',
            service: 'Kitchen Only',
        },
        {
            id: 3,
            date: '10/28/2024',
            status: 'Completed',
            statusVariant: 'success',
            name: 'Emma R.',
            avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=face',
            service: 'Closet Organization',
        },
        {
            id: 4,
            date: '10/12/2024',
            status: 'Completed',
            statusVariant: 'success',
            name: 'Rachel D.',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=face',
            service: 'Office Space',
        },
    ]

    return (
        <div className={cn('bg-background shadow-foreground/5 inset-ring-1 inset-ring-background ring-foreground/5 relative w-full overflow-hidden rounded-xl border border-transparent p-6 shadow-md ring-1', className)}>
            <div className="mb-6">
                <div className="flex gap-1.5">
                    <div className="bg-muted size-2 rounded-full border border-black/5"></div>
                    <div className="bg-muted size-2 rounded-full border border-black/5"></div>
                    <div className="bg-muted size-2 rounded-full border border-black/5"></div>
                </div>
                <div className="mt-3 text-lg font-medium">Recent Projects</div>
                <p className="mt-1 text-sm">Latest home organization projects completed in Cape Town</p>
            </div>
            <table
                className="w-max table-auto border-collapse lg:w-full"
                data-rounded="medium">
                <thead className="dark:bg-background bg-gray-950/5">
                    <tr className="*:border *:p-3 *:text-left *:text-sm *:font-medium">
                        <th className="rounded-l-[--card-radius]">#</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Client</th>
                        <th className="rounded-r-[--card-radius]">Service</th>
                    </tr>
                </thead>
                <tbody className="text-sm">
                    {projects.map((project, index) => (
                        <tr
                            key={project.id}
                            className="*:border *:p-2">
                            <td>{project.id}</td>
                            <td>{project.date}</td>
                            <td>
                                <span className={cn('rounded-full px-2 py-1 text-xs', project.statusVariant == 'success' && 'bg-lime-500/15 text-lime-800', project.statusVariant == 'danger' && 'bg-red-500/15 text-red-800', project.statusVariant == 'warning' && 'bg-yellow-500/15 text-yellow-800')}>{project.status}</span>
                            </td>
                            <td>
                                <div className="flex items-center gap-2">
                                    <div className="size-6 overflow-hidden rounded-full">
                                        <img
                                            src={project.avatar}
                                            alt={project.name}
                                            width="120"
                                            height="120"
                                            loading="lazy"
                                        />
                                    </div>
                                    <span className="text-foreground">{project.name}</span>
                                </div>
                            </td>
                            <td>{project.service}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
