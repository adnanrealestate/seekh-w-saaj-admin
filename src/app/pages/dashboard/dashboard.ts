import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent {
    isSidebarOpen = false;
    isLangDropdownOpen = false;
    isUserDropdownOpen = false;

    navItems = [
        { label: 'Dashboard', href: '#', icon: 'dashboard', active: true },
        { label: 'Orders', href: '#', icon: 'list_alt', active: false },
        { label: 'Menu Items', href: '#', icon: 'restaurant_menu', active: false },
        { label: 'Customers', href: '#', icon: 'people', active: false },
        { label: 'Tables', href: '#', icon: 'table_chart', active: false },
        { label: 'Reservations', href: '#', icon: 'event', active: false },
        { label: 'Analytics', href: '#', icon: 'bar_chart', active: false },
        { label: 'Settings', href: '#', icon: 'settings', active: false },
    ];

    languages = ['EN', 'ES', 'FR'];
    userOptions = ['Profile', 'Settings', 'Sign out'];
    metrics = [
        { label: "Today's Orders", value: '247', change: '+15%', icon: 'shopping_cart' },
        { label: "Today's Revenue", value: '$3,247', change: '+8%', icon: 'attach_money' },
        { label: 'Occupied Tables', value: '12', change: '12/15', icon: 'table_restaurant' },
        { label: 'Avg Wait Time', value: '12m', change: 'Good', icon: 'timer' },
    ];
    recentOrders = [
        { id: '#47', description: 'Table 5 - Pasta Carbonara', time: '2 minutes ago', status: 'Ready' },
        { id: '#46', description: 'Table 3 - Caesar Salad', time: '5 minutes ago', status: 'Cooking' },
        { id: '#45', description: 'Table 8 - Margherita Pizza', time: '8 minutes ago', status: 'Preparing' },
    ];
    quickActions = ['New Order', 'New Reservation', 'Manage Menu'];

    toggleSidebar() {
        this.isSidebarOpen = !this.isSidebarOpen;
    }

    closeSidebar() {
        this.isSidebarOpen = false;
    }

    toggleLangDropdown() {
        this.isLangDropdownOpen = !this.isLangDropdownOpen;
        this.isUserDropdownOpen = false;
    }

    toggleUserDropdown() {
        this.isUserDropdownOpen = !this.isUserDropdownOpen;
        this.isLangDropdownOpen = false;
    }

    selectLanguage(lang: string) {
        console.log(`Selected language: ${lang}`);
        this.isLangDropdownOpen = false;
    }

    handleUserAction(option: string) {
        console.log(`User action: ${option}`);
        this.isUserDropdownOpen = false;
        if (option === 'Sign out') {
            // Implement sign-out logic here
        }
    }

    handleQuickAction(action: string) {
        console.log(`Quick action: ${action}`);
    }

    // Handle clicks outside dropdowns
    onDocumentClick(event: MouseEvent) {
        const langDropdown = document.getElementById('langDropdown');
        const userDropdown = document.getElementById('userDropdown');
        const langButton = document.getElementById('langButton');
        const userButton = document.getElementById('userButton');

        if (
            !langDropdown?.contains(event.target as Node) &&
            !langButton?.contains(event.target as Node) &&
            !userDropdown?.contains(event.target as Node) &&
            !userButton?.contains(event.target as Node)
        ) {
            this.isLangDropdownOpen = false;
            this.isUserDropdownOpen = false;
        }
    }
}