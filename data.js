// data.js
const db = {
    courses: [
        {
            id: "c1",
            title: "Data Structures Easy to Advanced Course",
            instructor: "William Fiset (Google Engineer)",
            rating: "4.9",
            reviews: "(148,675)",
            thumbnail: "https://img.youtube.com/vi/RBSGKlAvoiM/maxresdefault.jpg",
            modules: [
                { id: "m1_1", title: "Abstract Data Types", type: "video", duration: "4m 28s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=0" },
                { id: "m1_2", title: "Introduction to Big-O", type: "video", duration: "12m 32s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=268" },
                { id: "m1_3", title: "Dynamic and Static Arrays", type: "video", duration: "10m 40s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=1020" },
                { id: "m1_4", title: "Dynamic Array Code", type: "video", duration: "7m 23s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=1660" },
                { id: "m1_5", title: "Linked Lists Introduction", type: "video", duration: "14m 13s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=2103" },
                { id: "m1_6", title: "Doubly Linked List Code", type: "video", duration: "9m 10s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=2956" },
                { id: "m1_7", title: "Stack Introduction", type: "video", duration: "11m 14s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=3506" },
                { id: "m1_8", title: "Stack Implementation", type: "video", duration: "3m 09s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=4180" },
                { id: "m1_9", title: "Stack Code", type: "video", duration: "3m 09s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=4369" },
                { id: "m1_10", title: "Queue Introduction", type: "video", duration: "6m 05s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=4558" },
                { id: "m1_11", title: "Queue Implementation", type: "video", duration: "5m 23s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=4923" },
                { id: "m1_12", title: "Queue Code", type: "video", duration: "4m 06s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=5246" },
                { id: "m1_13", title: "Priority Queue Introduction", type: "video", duration: "12m 44s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=5492" },
                { id: "m1_14", title: "Priority Queue Min/Max Heaps", type: "video", duration: "5m 39s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=6256" },
                { id: "m1_15", title: "Priority Queue Inserting Elements", type: "video", duration: "9m 32s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=6595" },
                { id: "m1_16", title: "Priority Queue Removing Elements", type: "video", duration: "13m 33s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=7167" },
                { id: "m1_17", title: "Priority Queue Code", type: "video", duration: "15m 26s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=7980" },
                { id: "m1_18", title: "Union Find Introduction", type: "video", duration: "5m 31s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=8906" },
                { id: "m1_19", title: "Union Find Kruskal's Algorithm", type: "video", duration: "6m 07s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=9237" },
                { id: "m1_20", title: "Union Find - Union & Find Operations", type: "video", duration: "10m 26s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=9604" },
                { id: "m1_21", title: "Union Find Path Compression", type: "video", duration: "6m 07s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=10230" },
                { id: "m1_22", title: "Union Find Code", type: "video", duration: "7m 17s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=10597" },
                { id: "m1_23", title: "Binary Search Tree Introduction", type: "video", duration: "12m 03s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=11034" },
                { id: "m1_24", title: "Binary Search Tree Insertion", type: "video", duration: "5m 23s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=11757" },
                { id: "m1_25", title: "Binary Search Tree Removal", type: "video", duration: "13m 27s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=12080" },
                { id: "m1_26", title: "Binary Search Tree Traversals", type: "video", duration: "11m 30s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=12887" },
                { id: "m1_27", title: "Binary Search Tree Code", type: "video", duration: "13m 09s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=13577" },
                { id: "m1_28", title: "Hash Table Hash Function", type: "video", duration: "16m 59s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=14366" },
                { id: "m1_29", title: "Hash Table Separate Chaining", type: "video", duration: "7m 45s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=15385" },
                { id: "m1_30", title: "Hash Table Separate Chaining Source Code", type: "video", duration: "11m 34s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=15850" },
                { id: "m1_31", title: "Hash Table Open Addressing", type: "video", duration: "10m 52s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=16544" },
                { id: "m1_32", title: "Hash Table Linear Probing", type: "video", duration: "13m 45s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=16996" },
                { id: "m1_33", title: "Hash Table Quadratic Probing", type: "video", duration: "9m 11s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=18021" },
                { id: "m1_34", title: "Hash Table Double Hashing", type: "video", duration: "14m 24s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=18572" },
                { id: "m1_35", title: "Hash Table Open Addressing Removing", type: "video", duration: "7m 06s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=19436" },
                { id: "m1_36", title: "Hash Table Open Addressing Code", type: "video", duration: "14m 34s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=19862" },
                { id: "m1_37", title: "Fenwick Tree Range Queries", type: "video", duration: "13m 10s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=20736" },
                { id: "m1_38", title: "Fenwick Tree Point Updates", type: "video", duration: "4m 23s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=21526" },
                { id: "m1_39", title: "Fenwick Tree Construction", type: "video", duration: "6m 12s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=21789" },
                { id: "m1_40", title: "Fenwick Tree Source Code", type: "video", duration: "5m 26s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=22161" },
                { id: "m1_41", title: "Suffix Array Introduction", type: "video", duration: "3m 07s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=22487" },
                { id: "m1_42", title: "Longest Common Prefix (LCP) Array", type: "video", duration: "3m 13s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=22674" },
                { id: "m1_43", title: "Suffix Array Finding Unique Substrings", type: "video", duration: "4m 29s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=22867" },
                { id: "m1_44", title: "LCS Problem Suffix Array", type: "video", duration: "11m 28s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=23136" },
                { id: "m1_45", title: "LCS Problem Suffix Array Part 2", type: "video", duration: "6m 37s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=23824" },
                { id: "m1_46", title: "Longest Repeated Substring Suffix Array", type: "video", duration: "4m 32s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=24221" },
                { id: "m1_47", title: "Balanced Binary Search Tree Rotations", type: "video", duration: "8m 30s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=24493" },
                { id: "m1_48", title: "AVL Tree Insertion", type: "video", duration: "8m 59s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=25003" },
                { id: "m1_49", title: "AVL Tree Removals", type: "video", duration: "8m 30s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=25542" },
                { id: "m1_50", title: "AVL Tree Source Code", type: "video", duration: "16m 37s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=26052" },
                { id: "m1_51", title: "Indexed Priority Queue | Data Structure", type: "video", duration: "24m 21s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=27049" },
                { id: "m1_52", title: "Indexed Priority Queue | Source Code", type: "video", duration: "7m 53s", url: "https://www.youtube.com/embed/RBSGKlAvoiM?start=28510" }
            ]
        },
        {
            id: "c2",
            title: "Harvard CS50: Introduction to Computer Science",
            instructor: "David J. Malan (Harvard University)",
            rating: "4.9",
            reviews: "(2.4M)",
            thumbnail: "https://img.youtube.com/vi/j9WZyLZCBfiM/maxresdefault.jpg",
            modules: [
                { id: "m2_1", title: "Week 0 - Scratch Foundations", type: "video", duration: "1h 55m", url: "https://www.youtube.com/embed/zVJm_X_fEwM?start=0" },
                { id: "m2_2", title: "Week 1 - C Programming Basics", type: "video", duration: "2h 10m", url: "https://www.youtube.com/embed/zVJm_X_fEwM?start=6900" },
                { id: "m2_3", title: "Week 2 - Compilation & Arrays", type: "video", duration: "2h 05m", url: "https://www.youtube.com/embed/zVJm_X_fEwM?start=14700" }
            ]
        },
        {
            id: "c3",
            title: "Python for Beginners - Comprehensive Bootcamp",
            instructor: "Mosh Hamedani (Code with Mosh)",
            rating: "4.8",
            reviews: "(42,912)",
            thumbnail: "https://img.youtube.com/vi/rfscVS0vtbw/maxresdefault.jpg",
            modules: [
                { id: "m3_1", title: "Introduction & Setup", type: "video", duration: "12m 40s", url: "https://www.youtube.com/embed/rfscVS0vtbw?start=0" },
                { id: "m3_2", title: "Variables and Primitive Types", type: "video", duration: "18m 15s", url: "https://www.youtube.com/embed/rfscVS0vtbw?start=760" },
                { id: "m3_3", title: "Control Flow Structures", type: "video", duration: "22m 10s", url: "https://www.youtube.com/embed/rfscVS0vtbw?start=1855" }
            ]
        },
        {
            id: "c4",
            title: "Full Stack Web Development with JavaScript",
            instructor: "Beau Carnes (freeCodeCamp)",
            rating: "4.7",
            reviews: "(89,301)",
            thumbnail: "https://img.youtube.com/vi/Qqx_wzMmFeA/maxresdefault.jpg",
            modules: [
                { id: "m4_1", title: "Introduction to HTML5 Semantic Tags", type: "video", duration: "25m 10s", url: "https://www.youtube.com/embed/Qqx_wzMmFeA?start=0" },
                { id: "m4_2", title: "CSS Flexbox & Responsive Layouts", type: "video", duration: "45m 30s", url: "https://www.youtube.com/embed/Qqx_wzMmFeA?start=1510" },
                { id: "m4_3", title: "Vanilla JavaScript Dom Manipulation", type: "video", duration: "1h 12m", url: "https://www.youtube.com/embed/Qqx_wzMmFeA?start=4240" }
            ]
        }
    ]
};