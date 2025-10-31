import { Dialog as HeadlessDialog, DialogTitle, DialogPanel, Transition, TransitionChild } from "@headlessui/react";
import { Fragment, useState } from "react";

export default function Dialog({title, children, onClose}){
    return (
        <Transition appear show={true} as={Fragment}>
            <HeadlessDialog as="div" className="relative z-50" onClose={onClose}>
            
                {/* Background overlay */}
                <TransitionChild as={Fragment}
                    enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100"
                    leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
                </TransitionChild>

                {/* Centered panel */}
                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <TransitionChild as={Fragment}
                        enter="ease-out duration-300" enterFrom="opacity-0 scale-95 translate-y-4" enterTo="opacity-100 scale-100 translate-y-0"
                        leave="ease-in duration-200" leaveFrom="opacity-100 scale-100 translate-y-0" leaveTo="opacity-0 scale-95 translate-y-4"
                    >
                        <DialogPanel
                            className="w-full md:max-h-[80vh] md:h-auto md:w-auto
                            bg-white rounded-2xl p-6  shadow-xl overflow-y-auto"
                        >
                            <DialogTitle className="text-xl font-semibold mb-4">
                                {title}
                            </DialogTitle>

                            {children}
                            
                        </DialogPanel>
                    </TransitionChild>
                </div> {/*centered panel*/}
            </HeadlessDialog>
        </Transition>
    );
}