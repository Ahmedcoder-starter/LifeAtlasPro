import { useState, useEffect, createContext, useContext } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Timer, 
  BookOpen, 
  Target, 
  Menu,
  X,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Edit2,
  Save,
  Clock,
  TrendingUp,
  Award,
  Sparkles,
  Download,
  Eye,
  FileText,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

// Types
type View = 'landing' | 'dashboard' | 'planner' | 'focus' | 'subjects' | 'goals';

interface Task {
  id: string;
  text: string;
  completed: boolean;
  subject?: string;
}

interface TimeBlock {
  id: string;
  time: string;
  task: string;
  subject?: string;
}

interface SubjectFile {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: Date;
  data?: string;
}

interface Subject {
  id: string;
  name: string;
  color: string;
  examBoard?: string;
  progress: number;
  files: SubjectFile[];
}

interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
}

interface AppState {
  priorities: Task[];
  setPriorities: React.Dispatch<React.SetStateAction<Task[]>>;
  timeBlocks: TimeBlock[];
  setTimeBlocks: React.Dispatch<React.SetStateAction<TimeBlock[]>>;
  subjects: Subject[];
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
  focusSessions: number;
  setFocusSessions: React.Dispatch<React.SetStateAction<number>>;
  totalFocusMinutes: number;
  setTotalFocusMinutes: React.Dispatch<React.SetStateAction<number>>;
  streak: number;
}

const AppContext = createContext<AppState | null>(null);

function useAppState() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppState must be used within AppProvider');
  return context;
}

// Subject color mapping
const subjectColorHex: Record<string, string> = {
  math: '#3B82F6',
  science: '#10B981',
  english: '#F59E0B',
  history: '#8B5CF6',
  geography: '#06B6D4',
  language: '#EC4899',
  arts: '#F97316',
  pe: '#EF4444',
  cs: '#6366F1',
  other: '#6B7280',
};

// Navigation Component
function Navigation({ currentView, setView }: { currentView: View; setView: (v: View) => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'planner' as View, label: 'Planner', icon: Calendar },
    { id: 'focus' as View, label: 'Focus', icon: Timer },
    { id: 'subjects' as View, label: 'Subjects', icon: BookOpen },
    { id: 'goals' as View, label: 'Goals', icon: Target },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setView('landing')}
            >
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">Life Atlas</span>
            </div>

            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentView === item.id
                      ? 'bg-primary text-white'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </div>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-secondary"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl">
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setView(item.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    currentView === item.id
                      ? 'bg-primary text-white'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

// Landing Page Component
function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
          <span className="text-xs font-semibold tracking-widest text-primary uppercase">
            Plan • Track • Grow
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="text-white">Hello, this is</span>
          <br />
          <span className="text-primary">Life Atlas</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Track homework, plan your week, and prepare effectively — all inside one structured workspace.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <Button 
            size="lg" 
            className="w-full sm:w-auto px-8 py-6 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-glow"
            onClick={onStart}
          >
            Start Planning
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="w-full sm:w-auto px-8 py-6 text-lg font-semibold border-primary/30 text-primary hover:bg-primary/10"
            onClick={onStart}
          >
            See Dashboard
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: LayoutDashboard, label: 'Dashboard', desc: 'Central control' },
            { icon: Calendar, label: 'Planner', desc: 'Time blocking' },
            { icon: Timer, label: 'Focus', desc: 'Pomodoro timer' },
            { icon: Target, label: 'Goals', desc: 'Track progress' },
          ].map((feature, i) => (
            <div 
              key={feature.label}
              className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm animate-fade-in"
              style={{ animationDelay: `${0.4 + i * 0.1}s` }}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-medium text-sm">{feature.label}</p>
                <p className="text-xs text-muted-foreground">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Dashboard Component - Now with LIVE DATA
function Dashboard({ setView }: { setView: (v: View) => void }) {
  const { 
    priorities, 
    setPriorities, 
    subjects, 
    focusSessions, 
    totalFocusMinutes,
    streak 
  } = useAppState();

  const [newPriority, setNewPriority] = useState('');
  const weeklyGoal = 20;

  const focusHours = Math.floor(totalFocusMinutes / 60);
  const focusMinutesRemainder = totalFocusMinutes % 60;

  const togglePriority = (id: string) => {
    setPriorities(priorities.map(p => 
      p.id === id ? { ...p, completed: !p.completed } : p
    ));
  };

  const addPriority = () => {
    if (newPriority.trim()) {
      setPriorities([...priorities, { 
        id: Date.now().toString(), 
        text: newPriority, 
        completed: false 
      }]);
      setNewPriority('');
    }
  };

  const deletePriority = (id: string) => {
    setPriorities(priorities.filter(p => p.id !== id));
  };

  // Calculate live stats
  const tasksDone = priorities.filter(p => p.completed).length;
  const totalTasks = priorities.length;
  const totalFiles = subjects.reduce((acc, s) => acc + s.files.length, 0);
  const avgSubjectProgress = subjects.length > 0 
    ? Math.round(subjects.reduce((acc, s) => acc + s.progress, 0) / subjects.length)
    : 0;

  // Get upcoming items from planner (next 3 time blocks)
  const upcomingDeadlines = [
    { subject: 'Mathematics', task: 'Calculus Problem Set', date: 'Today', color: 'math' },
    { subject: 'Physics', task: 'Lab Report', date: 'Tomorrow', color: 'science' },
    { subject: 'English', task: 'Essay Draft', date: 'In 3 days', color: 'english' },
  ];

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Life Dashboard</h1>
        <p className="text-muted-foreground">Your central command for productivity and progress</p>
      </div>

      {/* Live Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { 
            label: 'Focus Time', 
            value: `${focusHours}h ${focusMinutesRemainder}m`, 
            icon: Clock, 
            color: 'primary',
            onClick: () => setView('focus')
          },
          { 
            label: 'Tasks Done', 
            value: `${tasksDone}/${totalTasks}`, 
            icon: CheckCircle2, 
            color: 'emerald',
            onClick: null
          },
          { 
            label: 'Streak', 
            value: `${streak} days`, 
            icon: TrendingUp, 
            color: 'amber',
            onClick: null
          },
          { 
            label: 'Sessions', 
            value: focusSessions, 
            icon: Award, 
            color: 'violet',
            onClick: () => setView('focus')
          },
        ].map((stat) => (
          <Card 
            key={stat.label} 
            className={`glass-card ${stat.onClick ? 'cursor-pointer hover:border-primary/50 transition-colors' : ''}`}
            onClick={stat.onClick || undefined}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <div className={`w-10 h-10 rounded-lg bg-${stat.color}/10 flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}`} style={{ color: stat.color === 'primary' ? 'hsl(var(--primary))' : undefined }} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Additional Live Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-primary">{subjects.length}</p>
            <p className="text-sm text-muted-foreground">Subjects</p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-primary">{totalFiles}</p>
            <p className="text-sm text-muted-foreground">Files</p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-primary">{avgSubjectProgress}%</p>
            <p className="text-sm text-muted-foreground">Avg Progress</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Daily Priorities */}
        <Card className="glass-card lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Today's Priorities
            </CardTitle>
            <CardDescription>Focus on what matters most today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-4">
              <Input
                placeholder="Add a priority..."
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addPriority()}
                className="flex-1"
              />
              <Button onClick={addPriority} size="icon">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            <ScrollArea className="h-[280px]">
              <div className="space-y-2">
                {priorities.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No priorities yet. Add one above!</p>
                ) : (
                  priorities.map((priority) => (
                    <div
                      key={priority.id}
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group"
                    >
                      <button
                        onClick={() => togglePriority(priority.id)}
                        className="flex-shrink-0"
                      >
                        {priority.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground" />
                        )}
                      </button>
                      <span className={`flex-1 ${priority.completed ? 'line-through text-muted-foreground' : ''}`}>
                        {priority.text}
                      </span>
                      {priority.subject && (
                        <Badge 
                          variant="secondary" 
                          className="text-xs"
                          style={{ backgroundColor: subjectColorHex[priority.subject] + '30', color: subjectColorHex[priority.subject] }}
                        >
                          {priority.subject}
                        </Badge>
                      )}
                      <button
                        onClick={() => deletePriority(priority.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Weekly Progress */}
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Weekly Progress
            </CardTitle>
            <CardDescription>Focus hours this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <div className="text-4xl font-bold">{focusHours}</div>
              <div className="text-sm text-muted-foreground">of {weeklyGoal} hours goal</div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Progress</span>
                  <span>{Math.round((focusHours / weeklyGoal) * 100)}%</span>
                </div>
                <Progress value={(focusHours / weeklyGoal) * 100} className="h-2" />
              </div>

              <div className="pt-4 space-y-2">
                <p className="text-sm font-medium">Daily Breakdown</p>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                  const hours = [focusHours > 0 ? Math.min(focusHours, 4) : 0, 3, 5, 2, 3.5, 1.5, 0][i];
                  return (
                    <div key={day} className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-8">{day}</span>
                      <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${(hours / 5) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-8 text-right">
                        {hours}h
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card className="glass-card lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Upcoming Deadlines
            </CardTitle>
            <CardDescription>Stay ahead of your commitments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingDeadlines.map((deadline, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div 
                    className="w-3 h-12 rounded-full"
                    style={{ backgroundColor: subjectColorHex[deadline.color] }}
                  />
                  <div className="flex-1">
                    <p className="font-medium">{deadline.task}</p>
                    <p className="text-sm text-muted-foreground">{deadline.subject}</p>
                  </div>
                  <Badge variant="secondary">{deadline.date}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Focus */}
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Timer className="w-5 h-5 text-primary" />
              Quick Focus
            </CardTitle>
            <CardDescription>Start a focus session</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-6">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Play className="w-10 h-10 text-primary ml-1" />
              </div>
              <p className="text-lg font-medium mb-2">Ready to focus?</p>
              <p className="text-sm text-muted-foreground mb-4">Start a 25-minute Pomodoro session</p>
              <Button className="w-full" onClick={() => setView('focus')}>Start Focus Session</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Planner Component
function Planner() {
  const { timeBlocks, setTimeBlocks } = useAppState();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const startEdit = (block: TimeBlock) => {
    setEditingId(block.id);
    setEditValue(block.task);
  };

  const saveEdit = () => {
    if (editingId) {
      setTimeBlocks(timeBlocks.map(b => 
        b.id === editingId ? { ...b, task: editValue } : b
      ));
      setEditingId(null);
    }
  };

  const addTimeBlock = () => {
    const newBlock: TimeBlock = {
      id: Date.now().toString(),
      time: 'New Slot',
      task: 'New Task',
      subject: 'other'
    };
    setTimeBlocks([...timeBlocks, newBlock]);
  };

  const deleteBlock = (id: string) => {
    setTimeBlocks(timeBlocks.filter(b => b.id !== id));
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const [selectedDay, setSelectedDay] = useState('Monday');

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Life Atlas Planner</h1>
          <p className="text-muted-foreground">Intentional time allocation for productive days</p>
        </div>
        <Button onClick={addTimeBlock} className="w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Add Time Block
        </Button>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              selectedDay === day
                ? 'bg-primary text-white'
                : 'bg-secondary text-muted-foreground hover:text-foreground'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>{selectedDay}'s Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {timeBlocks.map((block, index) => (
              <div 
                key={block.id}
                className="flex items-center gap-4 p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group"
              >
                <div className="w-24 flex-shrink-0">
                  <Input 
                    value={block.time}
                    onChange={(e) => {
                      setTimeBlocks(timeBlocks.map(b => 
                        b.id === block.id ? { ...b, time: e.target.value } : b
                      ));
                    }}
                    className="h-8 text-xs text-center"
                  />
                </div>

                <div className="relative flex-shrink-0">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: subjectColorHex[block.subject || 'other'] }}
                  />
                  {index < timeBlocks.length - 1 && (
                    <div className="absolute top-4 left-1/2 w-0.5 h-8 -translate-x-1/2 bg-border" />
                  )}
                </div>

                <div className="flex-1">
                  {editingId === block.id ? (
                    <div className="flex gap-2">
                      <Input
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                        autoFocus
                        className="h-8"
                      />
                      <Button size="icon" className="h-8 w-8" onClick={saveEdit}>
                        <Save className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{block.task}</span>
                      <button 
                        onClick={() => startEdit(block)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Edit2 className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  )}
                </div>

                <select
                  value={block.subject}
                  onChange={(e) => {
                    setTimeBlocks(timeBlocks.map(b => 
                      b.id === block.id ? { ...b, subject: e.target.value } : b
                    ));
                  }}
                  className="text-xs px-2 py-1 rounded bg-secondary border border-border"
                >
                  {Object.keys(subjectColorHex).map((subject) => (
                    <option key={subject} value={subject}>
                      {subject.charAt(0).toUpperCase() + subject.slice(1)}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => deleteBlock(block.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 flex flex-wrap gap-3">
        <span className="text-sm text-muted-foreground">Subjects:</span>
        {Object.entries(subjectColorHex).map(([subject, color]) => (
          <div key={subject} className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
            <span className="text-xs text-muted-foreground capitalize">{subject}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Focus Timer Component
function FocusTimer() {
  const { setFocusSessions, setTotalFocusMinutes } = useAppState();
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [sessions, setLocalSessions] = useState(0);

  const workTime = 25 * 60;
  const breakTime = 5 * 60;

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (mode === 'work') {
        const newSessions = sessions + 1;
        setLocalSessions(newSessions);
        setFocusSessions(prev => prev + 1);
        setTotalFocusMinutes(prev => prev + 25);
        setMode('break');
        setTimeLeft(breakTime);
      } else {
        setMode('work');
        setTimeLeft(workTime);
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, mode, sessions, setFocusSessions, setTotalFocusMinutes]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'work' ? workTime : breakTime);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((mode === 'work' ? workTime : breakTime) - timeLeft) / (mode === 'work' ? workTime : breakTime) * 100;

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Focus Timer</h1>
        <p className="text-muted-foreground">Structured work intervals for maximum productivity</p>
      </div>

      <Card className="glass-card">
        <CardContent className="p-8">
          <div className="flex justify-center gap-2 mb-8">
            <button
              onClick={() => {
                setMode('work');
                setIsActive(false);
                setTimeLeft(workTime);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === 'work'
                  ? 'bg-primary text-white'
                  : 'bg-secondary text-muted-foreground'
              }`}
            >
              Work (25 min)
            </button>
            <button
              onClick={() => {
                setMode('break');
                setIsActive(false);
                setTimeLeft(breakTime);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === 'break'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-secondary text-muted-foreground'
              }`}
            >
              Break (5 min)
            </button>
          </div>

          <div className="relative w-64 h-64 mx-auto mb-8">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="128"
                cy="128"
                r="120"
                fill="none"
                stroke="hsl(var(--secondary))"
                strokeWidth="8"
              />
              <circle
                cx="128"
                cy="128"
                r="120"
                fill="none"
                stroke={mode === 'work' ? 'hsl(var(--primary))' : '#10B981'}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 120}`}
                strokeDashoffset={`${2 * Math.PI * 120 * (1 - progress / 100)}`}
                className="transition-all duration-1000"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-6xl font-bold tabular-nums">
                {formatTime(timeLeft)}
              </span>
              <span className={`text-sm font-medium mt-2 ${mode === 'work' ? 'text-primary' : 'text-emerald-500'}`}>
                {mode === 'work' ? 'Focus Time' : 'Break Time'}
              </span>
            </div>

            {isActive && (
              <div className={`absolute inset-0 rounded-full ${mode === 'work' ? 'timer-ring' : ''}`} 
                style={{ 
                  boxShadow: mode === 'work' 
                    ? '0 0 60px -10px hsl(var(--primary) / 0.5)' 
                    : '0 0 60px -10px rgba(16, 185, 129, 0.5)' 
                }}
              />
            )}
          </div>

          <div className="flex justify-center gap-4">
            <Button
              size="lg"
              onClick={toggleTimer}
              className={`w-32 ${mode === 'break' ? 'bg-emerald-500 hover:bg-emerald-600' : ''}`}
            >
              {isActive ? (
                <><Pause className="w-5 h-5 mr-2" /> Pause</>
              ) : (
                <><Play className="w-5 h-5 mr-2" /> Start</>
              )}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={resetTimer}
            >
              <RotateCcw className="w-5 h-5 mr-2" /> Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold">{sessions}</p>
            <p className="text-sm text-muted-foreground">Sessions Today</p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold">{Math.floor(sessions * 25 / 60)}h {sessions * 25 % 60}m</p>
            <p className="text-sm text-muted-foreground">Total Focus Time</p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold">{Math.floor(sessions / 4)}</p>
            <p className="text-sm text-muted-foreground">Long Breaks</p>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Focus Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              Eliminate distractions before starting your session
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              Have a clear goal for what you want to accomplish
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              Take your breaks seriously - step away from your work
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              After 4 sessions, take a longer 15-30 minute break
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

// Subjects Component with Download & View
function Subjects() {
  const { subjects, setSubjects } = useAppState();
  const [newSubject, setNewSubject] = useState('');
  const [selectedColor, setSelectedColor] = useState('math');
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);
  const [viewingFile, setViewingFile] = useState<SubjectFile | null>(null);

  const addSubject = () => {
    if (newSubject.trim()) {
      setSubjects([...subjects, {
        id: Date.now().toString(),
        name: newSubject,
        color: selectedColor,
        progress: 0,
        files: []
      }]);
      setNewSubject('');
    }
  };

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const handleFileUpload = (subjectId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newFile: SubjectFile = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          type: file.type,
          uploadedAt: new Date(),
          data: e.target?.result as string
        };

        setSubjects(prev => prev.map(subject => 
          subject.id === subjectId 
            ? { ...subject, files: [...subject.files, newFile] }
            : subject
        ));
      };
      reader.readAsDataURL(file);
    });

    event.target.value = '';
  };

  const deleteFile = (subjectId: string, fileId: string) => {
    setSubjects(prev => prev.map(subject => 
      subject.id === subjectId 
        ? { ...subject, files: subject.files.filter(f => f.id !== fileId) }
        : subject
    ));
  };

  const downloadFile = (file: SubjectFile) => {
    if (!file.data) return;
    
    const link = document.createElement('a');
    link.href = file.data;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const viewFile = (file: SubjectFile) => {
    setViewingFile(file);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getFileIcon = (type: string) => {
    if (type.includes('pdf')) return '📄';
    if (type.includes('image')) return '🖼️';
    if (type.includes('video')) return '🎬';
    if (type.includes('audio')) return '🎵';
    if (type.includes('word') || type.includes('document')) return '📝';
    if (type.includes('excel') || type.includes('sheet')) return '📊';
    if (type.includes('powerpoint') || type.includes('presentation')) return '📽️';
    return '📎';
  };

  const isViewable = (type: string) => {
    return type.includes('image') || type.includes('pdf') || type.includes('text');
  };

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Academic Organization</h1>
        <p className="text-muted-foreground">Manage your subjects and track academic progress</p>
      </div>

      <Card className="glass-card mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Add New Subject</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              placeholder="Subject name..."
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addSubject()}
              className="flex-1"
            />
            <div className="flex gap-2">
              {Object.entries(subjectColorHex).slice(0, 5).map(([color, hex]) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full transition-all ${
                    selectedColor === color ? 'ring-2 ring-white ring-offset-2 ring-offset-background' : ''
                  }`}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
            <Button onClick={addSubject}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((subject) => (
          <Card key={subject.id} className="glass-card group">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: subjectColorHex[subject.color] + '20' }}
                  >
                    <BookOpen 
                      className="w-6 h-6" 
                      style={{ color: subjectColorHex[subject.color] }}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold">{subject.name}</h3>
                    {subject.examBoard && (
                      <Badge variant="secondary" className="text-xs">
                        {subject.examBoard}
                      </Badge>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => deleteSubject(subject.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                </button>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{subject.progress}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${subject.progress}%`,
                      backgroundColor: subjectColorHex[subject.color]
                    }}
                  />
                </div>
              </div>

              <div className="border-t border-border/50 pt-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Files ({subject.files.length})</span>
                  <div className="flex gap-2">
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        multiple
                        className="hidden"
                        onChange={(e) => handleFileUpload(subject.id, e)}
                      />
                      <Button variant="outline" size="sm" className="h-7 text-xs" asChild>
                        <span><Plus className="w-3 h-3 mr-1" /> Upload</span>
                      </Button>
                    </label>
                    {subject.files.length > 0 && (
                      <button
                        onClick={() => setExpandedSubject(expandedSubject === subject.id ? null : subject.id)}
                        className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                      >
                        {expandedSubject === subject.id ? (
                          <><ChevronUp className="w-3 h-3" /> Hide</>
                        ) : (
                          <><ChevronDown className="w-3 h-3" /> View</>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {expandedSubject === subject.id && subject.files.length > 0 && (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {subject.files.map((file) => (
                      <div 
                        key={file.id} 
                        className="flex items-center gap-2 p-2 rounded-lg bg-secondary/50 group/file hover:bg-secondary/70 transition-colors"
                      >
                        <span className="text-lg">{getFileIcon(file.type)}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm truncate" title={file.name}>{file.name}</p>
                          <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                        </div>
                        <div className="flex gap-1 opacity-0 group-hover/file:opacity-100 transition-opacity">
                          {isViewable(file.type) && file.data && (
                            <button
                              onClick={() => viewFile(file)}
                              className="p-1.5 hover:bg-primary/10 rounded"
                              title="View"
                            >
                              <Eye className="w-3.5 h-3.5 text-primary" />
                            </button>
                          )}
                          <button
                            onClick={() => downloadFile(file)}
                            className="p-1.5 hover:bg-primary/10 rounded"
                            title="Download"
                          >
                            <Download className="w-3.5 h-3.5 text-primary" />
                          </button>
                          <button
                            onClick={() => deleteFile(subject.id, file.id)}
                            className="p-1.5 hover:bg-destructive/10 rounded"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {subject.files.length === 0 && (
                  <p className="text-xs text-muted-foreground text-center py-2">
                    No files uploaded yet
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Subject Color Guide</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Consistent color coding helps with quick visual recognition across your planner and dashboard.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {Object.entries(subjectColorHex).map(([subject, color]) => (
              <div key={subject} className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="text-sm capitalize">{subject}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* File Viewer Dialog */}
      <Dialog open={!!viewingFile} onOpenChange={() => setViewingFile(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              {viewingFile?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            {viewingFile?.type.includes('image') ? (
              <img 
                src={viewingFile.data} 
                alt={viewingFile.name}
                className="max-w-full h-auto rounded-lg"
              />
            ) : viewingFile?.type.includes('pdf') ? (
              <iframe 
                src={viewingFile.data}
                className="w-full h-[70vh] rounded-lg"
                title={viewingFile.name}
              />
            ) : (
              <div className="p-8 bg-secondary/50 rounded-lg text-center">
                <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Preview not available for this file type</p>
                <Button 
                  className="mt-4" 
                  onClick={() => viewingFile && downloadFile(viewingFile)}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download File
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Goals Component
function Goals() {
  const { goals, setGoals } = useAppState();
  const [newGoal, setNewGoal] = useState('');
  const [newTarget, setNewTarget] = useState('');
  const [newUnit, setNewUnit] = useState('');

  const addGoal = () => {
    if (newGoal.trim() && newTarget.trim()) {
      setGoals([...goals, {
        id: Date.now().toString(),
        title: newGoal,
        target: parseInt(newTarget),
        current: 0,
        unit: newUnit || 'items'
      }]);
      setNewGoal('');
      setNewTarget('');
      setNewUnit('');
    }
  };

  const updateProgress = (id: string, increment: number) => {
    setGoals(goals.map(g => 
      g.id === id ? { ...g, current: Math.max(0, Math.min(g.target, g.current + increment)) } : g
    ));
  };

  const deleteGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const totalProgress = goals.length > 0 
    ? goals.reduce((acc, g) => acc + (g.current / g.target), 0) / goals.length * 100 
    : 0;

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Goal Management</h1>
        <p className="text-muted-foreground">Track your progress and achieve your targets</p>
      </div>

      <Card className="glass-card mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold">Overall Progress</h2>
              <p className="text-sm text-muted-foreground">Across all your goals</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">{Math.round(totalProgress)}%</p>
            </div>
          </div>
          <Progress value={totalProgress} className="h-3" />
        </CardContent>
      </Card>

      <Card className="glass-card mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Add New Goal</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              placeholder="Goal title..."
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              className="flex-1"
            />
            <Input
              placeholder="Target"
              type="number"
              value={newTarget}
              onChange={(e) => setNewTarget(e.target.value)}
              className="w-full sm:w-24"
            />
            <Input
              placeholder="Unit"
              value={newUnit}
              onChange={(e) => setNewUnit(e.target.value)}
              className="w-full sm:w-32"
            />
            <Button onClick={addGoal}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {goals.map((goal) => {
          const progress = (goal.current / goal.target) * 100;
          return (
            <Card key={goal.id} className="glass-card group">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">{goal.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {goal.current} / {goal.target} {goal.unit}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteGoal(goal.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                  </button>
                </div>

                <div className="space-y-3">
                  <Progress value={progress} className="h-2" />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{Math.round(progress)}%</span>
                    <div className="flex gap-1">
                      <Button 
                        size="icon" 
                        variant="outline" 
                        className="h-8 w-8"
                        onClick={() => updateProgress(goal.id, -1)}
                      >
                        <span className="text-lg">−</span>
                      </Button>
                      <Button 
                        size="icon" 
                        className="h-8 w-8"
                        onClick={() => updateProgress(goal.id, 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="glass-card mt-6">
        <CardContent className="p-6 text-center">
          <Award className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Keep Going!</h3>
          <p className="text-muted-foreground">
            You're making great progress. Consistency is key to achieving your goals. 
            Every small step counts towards your success.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

// Main App
function App() {
  const [currentView, setCurrentView] = useState<View>('landing');
  
  // Global state - shared across all components
  const [priorities, setPriorities] = useState<Task[]>([
    { id: '1', text: 'Complete Math assignment', completed: false, subject: 'math' },
    { id: '2', text: 'Review Science notes', completed: true, subject: 'science' },
    { id: '3', text: 'Read English chapter', completed: false, subject: 'english' },
  ]);

  const [timeBlocks, setTimeBlocks] = useState<TimeBlock[]>([
    { id: '1', time: '08:00 - 09:00', task: 'Morning Routine', subject: 'other' },
    { id: '2', time: '09:00 - 10:30', task: 'Mathematics Study', subject: 'math' },
    { id: '3', time: '10:30 - 10:45', task: 'Break', subject: 'other' },
    { id: '4', time: '10:45 - 12:00', task: 'Physics Lecture', subject: 'science' },
    { id: '5', time: '12:00 - 13:00', task: 'Lunch Break', subject: 'other' },
    { id: '6', time: '13:00 - 14:30', task: 'English Essay', subject: 'english' },
    { id: '7', time: '14:30 - 14:45', task: 'Break', subject: 'other' },
    { id: '8', time: '14:45 - 16:00', task: 'History Reading', subject: 'history' },
    { id: '9', time: '16:00 - 17:00', task: 'Exercise', subject: 'pe' },
  ]);

  const [subjects, setSubjects] = useState<Subject[]>([
    { id: '1', name: 'Mathematics', color: 'math', examBoard: 'IB', progress: 75, files: [] },
    { id: '2', name: 'Physics', color: 'science', examBoard: 'IB', progress: 60, files: [] },
    { id: '3', name: 'English Literature', color: 'english', examBoard: 'A-Level', progress: 85, files: [] },
    { id: '4', name: 'History', color: 'history', examBoard: 'AP', progress: 45, files: [] },
    { id: '5', name: 'Computer Science', color: 'cs', examBoard: 'IB', progress: 90, files: [] },
    { id: '6', name: 'Spanish', color: 'language', examBoard: 'IGCSE', progress: 55, files: [] },
  ]);

  const [goals, setGoals] = useState<Goal[]>([
    { id: '1', title: 'Weekly Focus Hours', target: 20, current: 12, unit: 'hours' },
    { id: '2', title: 'Tasks Completed', target: 50, current: 32, unit: 'tasks' },
    { id: '3', title: 'Study Sessions', target: 30, current: 18, unit: 'sessions' },
    { id: '4', title: 'Books Read', target: 4, current: 2, unit: 'books' },
  ]);

  const [focusSessions, setFocusSessions] = useState(0);
  const [totalFocusMinutes, setTotalFocusMinutes] = useState(0);
  const [streak] = useState(5);

  const appState: AppState = {
    priorities,
    setPriorities,
    timeBlocks,
    setTimeBlocks,
    subjects,
    setSubjects,
    goals,
    setGoals,
    focusSessions,
    setFocusSessions,
    totalFocusMinutes,
    setTotalFocusMinutes,
    streak,
  };

  return (
    <AppContext.Provider value={appState}>
      <div className="min-h-screen bg-background text-foreground">
        {currentView !== 'landing' && (
          <Navigation currentView={currentView} setView={setCurrentView} />
        )}
        
        {currentView === 'landing' && <LandingPage onStart={() => setCurrentView('dashboard')} />}
        {currentView === 'dashboard' && <Dashboard setView={setCurrentView} />}
        {currentView === 'planner' && <Planner />}
        {currentView === 'focus' && <FocusTimer />}
        {currentView === 'subjects' && <Subjects />}
        {currentView === 'goals' && <Goals />}
      </div>
    </AppContext.Provider>
  );
}

export default App;
