import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, X } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export function EditProfileScreen({ onClose }: { onClose?: () => void }) {
    const navigate = useNavigate();
    const { user, updateProfile } = useAppStore();

    // Initial state for comparison
    const [initialState] = useState({
        name: user.name,
        headline: user.headline,
        location: user.location,
        about: user.about,
        skills: user.skills.join(', '),
        experience: user.experience || [],
        education: user.education || []
    });

    // Basic Info State
    const [basicData, setBasicData] = useState({
        name: user.name,
        headline: user.headline,
        location: user.location,
        about: user.about,
    });

    // Skills State
    const [skills, setSkills] = useState(user.skills.join(', '));

    // Experience State
    const [experiences, setExperiences] = useState(user.experience || []);
    // Education State
    const [education, setEducation] = useState(user.education || []);

    // Check for changes
    const isDirty = () => {
        const currentCheck = {
            name: basicData.name,
            headline: basicData.headline,
            location: basicData.location,
            about: basicData.about,
            skills: skills,
            experience: experiences,
            education: education
        };
        // Simple JSON comparison for this use case
        return JSON.stringify(currentCheck) !== JSON.stringify(initialState);
    };

    const hasChanges = isDirty();

    const handleBasicChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setBasicData(prev => ({ ...prev, [name]: value }));
    };

    const handleClose = () => {
        if (hasChanges) {
            if (window.confirm("You have unsaved changes. Are you sure you want to discard them?")) {
                if (onClose) onClose();
                else navigate(-1);
            }
        } else {
            if (onClose) onClose();
            else navigate(-1);
        }
    };

    const handleSave = () => {
        if (!hasChanges) return;

        updateProfile({
            ...basicData,
            skills: skills.split(',').map(s => s.trim()).filter(Boolean),
            experience: experiences,
            education: education
        });
        if (onClose) {
            onClose();
        } else {
            navigate(-1);
        }
    };

    // Generic handler to update item in list
    const updateItem = (list: any[], setList: any, id: number, field: string, value: string) => {
        setList(list.map(item => item.id === id ? { ...item, [field]: value } : item));
    };

    const handleAddExperience = () => {
        const newExp = {
            id: Date.now(),
            role: '',
            company: '',
            period: '',
            description: ''
        };
        setExperiences([...experiences, newExp]);
    };

    const handleAddEducation = () => {
        const newEdu = {
            id: Date.now(),
            degree: '',
            school: '',
            period: '',
            grade: ''
        };
        setEducation([...education, newEdu]);
    };

    const handleDeleteExperience = (id: number) => {
        setExperiences(experiences.filter(e => e.id !== id));
    };

    const handleDeleteEducation = (id: number) => {
        setEducation(education.filter(e => e.id !== id));
    };

    // Generic separator
    const Separator = () => <div className="h-px bg-gray-100 my-8" />;

    return (
        <div className={`bg-white ${onClose ? 'h-full overflow-y-auto' : 'min-h-screen'}`}>
            {/* Fixed Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between z-20">
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        aria-label="Close"
                    >
                        <X className="w-5 h-5 text-gray-900" />
                    </button>
                    <h1 className="text-lg font-bold text-gray-900">Edit Profile</h1>
                </div>
                <button
                    onClick={handleSave}
                    disabled={!hasChanges}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${hasChanges
                        ? 'bg-gray-900 text-white hover:bg-gray-800'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    <Save className="w-4 h-4" />
                    <span>Save</span>
                </button>
            </div>

            {/* Scrollable Content */}
            {/* Scrollable Content */}
            <div className="p-4 md:p-6 pb-20">
                <div className="max-w-2xl mx-auto space-y-6">
                    <h2 className="text-xl font-bold text-gray-900">Basic Info</h2>
                    {/* Basic Info Inputs... */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={basicData.name}
                            onChange={handleBasicChange}
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                            placeholder="e.g. Alex Morgan"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                        <input
                            type="text"
                            name="headline"
                            value={basicData.headline}
                            onChange={handleBasicChange}
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                            placeholder="e.g. Product Designer at TechFlow"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                        <input
                            type="text"
                            name="location"
                            value={basicData.location}
                            onChange={handleBasicChange}
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                            placeholder="e.g. San Francisco, CA"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">About</label>
                        <textarea
                            name="about"
                            value={basicData.about}
                            onChange={handleBasicChange}
                            rows={4}
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
                            placeholder="Tell us about yourself..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Skills (Comma separated)</label>
                        <input
                            type="text"
                            name="skills"
                            value={skills}
                            onChange={(e) => setSkills(e.target.value)}
                            placeholder="React, TypeScript, Node.js"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        />
                        <p className="text-xs text-gray-500 mt-1">Separate tags with commas</p>
                    </div>
                </div>

                <Separator />

                {/* Experience Section */}
                <section className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-900">Experience</h2>
                        <button
                            onClick={handleAddExperience}
                            className="text-sm text-blue-600 font-semibold hover:underline"
                        >
                            + Add
                        </button>
                    </div>

                    <div className="space-y-6">
                        {experiences.map((exp) => (
                            <div key={exp.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3 relative group">
                                <button
                                    onClick={() => handleDeleteExperience(exp.id)}
                                    className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-gray-500 uppercase">Role</label>
                                        <input
                                            value={exp.role}
                                            onChange={(e) => updateItem(experiences, setExperiences, exp.id, 'role', e.target.value)}
                                            className="w-full bg-transparent border-b border-gray-300 focus:border-blue-500 outline-none py-1 font-medium"
                                            placeholder="e.g. Senior Developer"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-gray-500 uppercase">Company</label>
                                        <input
                                            value={exp.company}
                                            onChange={(e) => updateItem(experiences, setExperiences, exp.id, 'company', e.target.value)}
                                            className="w-full bg-transparent border-b border-gray-300 focus:border-blue-500 outline-none py-1"
                                            placeholder="e.g. Google"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Period</label>
                                    <input
                                        value={exp.period}
                                        onChange={(e) => updateItem(experiences, setExperiences, exp.id, 'period', e.target.value)}
                                        className="w-full bg-transparent border-b border-gray-300 focus:border-blue-500 outline-none py-1 text-sm text-gray-600"
                                        placeholder="e.g. 2023 - Present"
                                    />
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Description</label>
                                    <textarea
                                        value={exp.description}
                                        onChange={(e) => updateItem(experiences, setExperiences, exp.id, 'description', e.target.value)}
                                        rows={2}
                                        className="w-full bg-transparent border-b border-gray-300 focus:border-blue-500 outline-none py-1 text-sm text-gray-600 resize-none"
                                        placeholder="Describe your role..."
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <Separator />

                {/* Education Section */}
                <section className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-900">Education</h2>
                        <button
                            onClick={handleAddEducation}
                            className="text-sm text-blue-600 font-semibold hover:underline"
                        >
                            + Add
                        </button>
                    </div>

                    <div className="space-y-6">
                        {education.map((edu) => (
                            <div key={edu.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3 relative group">
                                <button
                                    onClick={() => handleDeleteEducation(edu.id)}
                                    className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-gray-500 uppercase">School</label>
                                        <input
                                            value={edu.school}
                                            onChange={(e) => updateItem(education, setEducation, edu.id, 'school', e.target.value)}
                                            className="w-full bg-transparent border-b border-gray-300 focus:border-blue-500 outline-none py-1 font-medium"
                                            placeholder="e.g. MIT"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-gray-500 uppercase">Degree</label>
                                        <input
                                            value={edu.degree}
                                            onChange={(e) => updateItem(education, setEducation, edu.id, 'degree', e.target.value)}
                                            className="w-full bg-transparent border-b border-gray-300 focus:border-blue-500 outline-none py-1"
                                            placeholder="e.g. BS Computer Science"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-gray-500 uppercase">Period</label>
                                        <input
                                            value={edu.period}
                                            onChange={(e) => updateItem(education, setEducation, edu.id, 'period', e.target.value)}
                                            className="w-full bg-transparent border-b border-gray-300 focus:border-blue-500 outline-none py-1 text-sm text-gray-600"
                                            placeholder="e.g. 2018 - 2022"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-gray-500 uppercase">Grade</label>
                                        <input
                                            value={edu.grade}
                                            onChange={(e) => updateItem(education, setEducation, edu.id, 'grade', e.target.value)}
                                            className="w-full bg-transparent border-b border-gray-300 focus:border-blue-500 outline-none py-1 text-sm text-gray-600"
                                            placeholder="e.g. 3.9 GPA"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
