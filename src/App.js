import { BrowserRouter, Routes, Route } from 'react-router';
import './App.css';
import Header from './components/Header';
import UserRoleSelection from './components/UserRoleSelection';
import AvailableBooks from './components/Member/AvailableBooks';
import BorrowedBooks from './components/Member/BorrowedBooks';
import Dashboard from './components/Librarian/Dashboard';
import IssueBooks from './components/Librarian/IssueBooks';
import LibrarianHOC from './components/HOC/LibrarianHOC'
import MemberHOC from './components/HOC/MemberHOC'

// HOC for members
const AvailableBooksMembers = MemberHOC(AvailableBooks);
const BorrowedBooksMembers = MemberHOC(BorrowedBooks);

// HOC for Librarians
const DashboardLibrarian = LibrarianHOC(Dashboard);
const IssueBooksLibrarian = LibrarianHOC(IssueBooks);


function App() {
  return (
    <>
      <div className="App">
        <Header />
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<UserRoleSelection />} />
            <Route path='/home' element={<UserRoleSelection />} />

            <Route path='/availbooks' element={<AvailableBooksMembers />} />
            <Route path='/borrowedBooks' element={<BorrowedBooksMembers />} />

            <Route path='/Dashboard' element={<DashboardLibrarian />} />
            <Route path='/issueBooks' element={<IssueBooksLibrarian />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;

