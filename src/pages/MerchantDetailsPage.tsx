import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Edit3, Download, User, Mail, Phone, MapPin, Layers, Users, History, ArrowLeft, Tag, Loader2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { cn } from '../lib/utils';
import { platformService } from '../services/api';

export function MerchantDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: merchant, isLoading } = useQuery({
    queryKey: ['platform-business', id],
    queryFn: () => platformService.getBusiness(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!merchant) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
        <p className="text-on-surface-variant font-ui font-bold uppercase tracking-widest">Business not found</p>
        <button 
          onClick={() => navigate('/directory')}
          className="text-primary font-ui font-bold uppercase tracking-widest flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Directory
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <button 
              onClick={() => navigate('/directory')}
              className="text-primary hover:text-on-primary-container transition-colors font-ui text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Merchant Details
            </button>
            <span className="h-1 w-1 bg-outline-variant/40 rounded-full"></span>
            <span className="text-[10px] font-ui font-bold text-outline uppercase tracking-wider">ID: {merchant.id}</span>
          </div>
          <h1 className="font-h text-4xl font-bold text-on-surface">{merchant.name}</h1>
          <div className="flex items-center gap-4 mt-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary-container/10 text-primary text-xs font-ui font-bold uppercase tracking-tight">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
              {merchant.status}
            </span>
            <span className="text-on-surface-variant text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-outline" />
              Partner since {merchant.partnerSince}
            </span>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button className="px-5 py-2.5 border border-primary text-primary font-ui font-bold rounded-xl hover:bg-primary/5 transition-all flex items-center gap-2 text-sm uppercase tracking-wider">
            <Edit3 className="w-4 h-4" />
            Edit Profile
          </button>
          <button className="px-5 py-2.5 bg-primary text-on-primary font-ui font-bold rounded-xl hover:brightness-110 transition-all flex items-center gap-2 shadow-lg shadow-primary/10 text-sm uppercase tracking-wider">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 bg-surface-container border border-outline-variant/20 rounded-2xl p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
            <Tag className="w-32 h-32 rotate-12" />
          </div>
          <h3 className="font-ui font-bold text-[10px] uppercase tracking-widest text-outline mb-10 flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-primary" />
            Subscription details
          </h3>
          <div className="space-y-8">
            <div>
              <p className="text-[10px] text-outline uppercase tracking-widest mb-2 font-bold">Current Plan</p>
              <p className="font-h text-2xl font-bold text-secondary">{merchant.plan}</p>
            </div>
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-outline-variant/10">
              <div>
                <p className="text-[10px] text-outline uppercase tracking-widest mb-2 font-bold">Billing Cycle</p>
                <p className="text-on-surface font-ui font-bold text-sm">{merchant.billingCycle}</p>
              </div>
              <div>
                <p className="text-[10px] text-outline uppercase tracking-widest mb-2 font-bold">Next Renewal</p>
                <p className="text-on-surface font-ui font-bold text-sm">{merchant.nextRenewal}</p>
              </div>
            </div>
            <div className="pt-6 border-t border-outline-variant/10">
              <p className="text-[10px] text-outline uppercase tracking-widest mb-4 font-bold">Usage Level</p>
              <div className="h-2.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${merchant.usage}%` }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="h-full bg-primary rounded-full shadow-[0_0_8px_rgba(129,216,173,0.3)]"
                ></motion.div>
              </div>
              <p className="text-[10px] text-outline mt-3 text-right font-medium">{merchant.usage}% of monthly capacity</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-8 bg-surface-container border border-outline-variant/20 rounded-2xl p-8 shadow-sm">
          <h3 className="font-ui font-bold text-[10px] uppercase tracking-widest text-outline mb-10 flex items-center gap-2.5">
            <User className="w-4 h-4 text-primary" />
            Contact / Profile
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              <ContactInfo icon={<User />} label="Primary Owner" value={merchant.owner.name} />
              <ContactInfo icon={<Mail />} label="Email Address" value={merchant.owner.email} />
            </div>
            <div className="space-y-8">
              <ContactInfo icon={<Phone />} label="Phone" value={merchant.owner.phone} />
              <ContactInfo icon={<MapPin />} label="HQ Address" value={merchant.owner.address} />
            </div>
          </div>
        </div>

        <div className="md:col-span-6 bg-surface-container-low border border-outline-variant/30 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center group transition-all hover:bg-surface-container/50">
          <div className="w-16 h-16 rounded-3xl bg-surface-container-highest/50 flex items-center justify-center mb-6 text-outline group-hover:scale-110 transition-transform">
            <Layers className="w-8 h-8" />
          </div>
          <h4 className="font-h text-xl font-bold text-on-surface-variant mb-3">Branches Management</h4>
          <p className="text-outline text-sm leading-relaxed max-w-xs mb-8">Unified multi-location inventory and staff synchronization module.</p>
          <span className="px-4 py-1.5 rounded-lg bg-surface-container-highest text-outline text-[10px] uppercase font-ui font-bold tracking-widest border border-outline-variant/20">Coming Soon</span>
        </div>

        <div className="md:col-span-6 bg-surface-container-low border border-outline-variant/30 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center text-center group transition-all hover:bg-surface-container/50">
          <div className="w-16 h-16 rounded-3xl bg-surface-container-highest/50 flex items-center justify-center mb-6 text-outline group-hover:scale-110 transition-transform">
            <Users className="w-8 h-8" />
          </div>
          <h4 className="font-h text-xl font-bold text-on-surface-variant mb-3">Users & Permissions</h4>
          <p className="text-outline text-sm leading-relaxed max-w-xs mb-8">Granular access control and employee performance tracking dashboard.</p>
          <span className="px-4 py-1.5 rounded-lg bg-surface-container-highest text-outline text-[10px] uppercase font-ui font-bold tracking-widest border border-outline-variant/20">Coming Soon</span>
        </div>

        <div className="md:col-span-12 bg-surface-container-low border border-outline-variant/30 border-dashed rounded-2xl p-10 flex items-center gap-8 transition-all hover:bg-surface-container/50">
          <div className="w-14 h-14 rounded-2xl bg-surface-container-highest/50 flex items-center justify-center text-outline">
            <History className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <h4 className="font-ui font-bold text-lg text-on-surface-variant">Activity & Audit Logs</h4>
            <p className="text-outline text-sm">Real-time event streaming for all system interactions and configuration changes.</p>
          </div>
          <span className="px-4 py-1.5 rounded-lg bg-surface-container-highest text-outline text-[10px] uppercase font-ui font-bold tracking-widest border border-outline-variant/20">Coming Soon</span>
        </div>
      </div>
    </div>
  );
}

function ContactInfo({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex items-start gap-5 group">
      <div className="p-3 bg-surface-container-highest/50 rounded-xl text-primary transition-all group-hover:bg-primary/10 group-hover:scale-105">
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-outline uppercase tracking-widest font-bold mb-1.5">{label}</p>
        <p className="text-on-surface font-ui font-bold text-sm tracking-wide">{value}</p>
      </div>
    </div>
  );
}
