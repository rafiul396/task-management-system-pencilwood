import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import React from 'react';
import AddTaskModal from '../input-fields/AddTaskModal';
import UpdateTask from '../input-fields/UpdateTask';

const UpdateTaskModal = ({ isOpen, closeUp }) => {

    return (
        <div>
            <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={close}>
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="flex min-h-full items-center justify-center p-4">
                        <DialogPanel
                            transition
                            className="w-full max-w-md rounded-xl bg-white/5 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
                        >
                            <DialogTitle as="h3" className="text-base/7 font-medium text-white">

                            </DialogTitle>
                            {/* <AddTaskModal /> */}
                            <p className="mt-2 text-sm/6 text-white/50">
                                <UpdateTask closeUp={closeUp} />
                            </p>
                        </DialogPanel>
                    </div>
                </div>
            </Dialog>
        </div>
    );
};

export default UpdateTaskModal;