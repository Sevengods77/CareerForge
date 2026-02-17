import React from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import JobCard from './JobCard';
import { clsx } from 'clsx';

const COLUMNS = [
    { id: 'applied', title: 'Applied', color: 'bg-blue-50 border-blue-200 text-blue-700' },
    { id: 'screening', title: 'Screening', color: 'bg-yellow-50 border-yellow-200 text-yellow-700' },
    { id: 'interview', title: 'Interview', color: 'bg-violet-50 border-violet-200 text-violet-700' },
    { id: 'offer', title: 'Offer', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
    { id: 'rejected', title: 'Rejected', color: 'bg-red-50 border-red-200 text-red-700' }
];

// StrictModeDroppable to fix React 18 strict mode issue with beautiful-dnd
export const StrictModeDroppable = ({ children, ...props }) => {
    const [enabled, setEnabled] = React.useState(false);
    React.useEffect(() => {
        const animation = requestAnimationFrame(() => setEnabled(true));
        return () => {
            cancelAnimationFrame(animation);
            setEnabled(false);
        };
    }, []);
    if (!enabled) {
        return null;
    }
    return <Droppable {...props}>{children}</Droppable>;
};

const JobBoard = ({ jobs, onEdit, onStatusChange, viewMode = 'board' }) => {

    const handleDragEnd = (result) => {
        if (!result.destination) return;
        const { draggableId, destination } = result;
        if (destination.droppableId !== result.source.droppableId) {
            onStatusChange(draggableId, destination.droppableId);
        }
    };

    if (viewMode === 'list') {
        return (
            <div className="space-y-4">
                {jobs.length === 0 ? (
                    <div className="text-center py-20 text-slate-500">No jobs found. Add one to get started!</div>
                ) : (
                    jobs.map(job => (
                        <JobCard key={job.id} job={job} viewMode="list" onEdit={onEdit} />
                    ))
                )}
            </div>
        );
    }

    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <div className="flex gap-6 overflow-x-auto pb-8 min-h-[calc(100vh-250px)]">
                {COLUMNS.map(column => {
                    const columnJobs = jobs.filter(job => job.status === column.id);
                    return (
                        <div key={column.id} className="min-w-[300px] w-[300px] flex flex-col">
                            <div className={clsx("p-3 rounded-lg border mb-4 font-bold flex justify-between items-center shadow-sm", column.color)}>
                                <span>{column.title}</span>
                                <span className="bg-white/50 px-2 py-0.5 rounded text-sm">{columnJobs.length}</span>
                            </div>

                            <StrictModeDroppable droppableId={column.id}>
                                {(provided, snapshot) => (
                                    <div
                                        {...provided.droppableProps}
                                        ref={provided.innerRef}
                                        className={clsx(
                                            "flex-1 rounded-xl transition-colors p-2 space-y-3",
                                            snapshot.isDraggingOver ? "bg-slate-100/50 dashed border-2 border-slate-200" : ""
                                        )}
                                    >
                                        {columnJobs.map((job, index) => (
                                            <Draggable key={job.id} draggableId={job.id} index={index}>
                                                {(provided, snapshot) => (
                                                    <div
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        style={{ ...provided.draggableProps.style }}
                                                        className={snapshot.isDragging ? "rotate-2" : ""}
                                                    >
                                                        <JobCard job={job} onEdit={onEdit} viewMode="board" />
                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </StrictModeDroppable>
                        </div>
                    );
                })}
            </div>
        </DragDropContext>
    );
};

export default JobBoard;
