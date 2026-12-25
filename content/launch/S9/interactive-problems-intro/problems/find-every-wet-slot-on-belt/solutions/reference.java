import java.io.*;
import java.util.*;

public class Main {
    static int asked = 0, N, D;
    static long LIMIT = 1;
    static int[] WET;  // WET[i] is the number of wet slots among 1..i

    // The number of wet slots from l to r.
    static int scan(int l, int r) {
        if (++asked > LIMIT || l < 1 || l > r || r > N) {  // viz: scan
            System.out.println("Too many questions");
            System.exit(0);
        }
        return WET[r] - WET[l - 1];
    }

    static void search(int l, int r, int wet, List<Integer> found) {
        if (wet == 0) return;
        if (wet == r - l + 1) {
            for (int x = l; x <= r; x++) found.add(x);
            return;
        }
        int mid = (l + r) / 2;
        int left = scan(l, mid);
        search(l, mid, left, found);
        search(mid + 1, r, wet - left, found);
    }

    // Return the wet slots in increasing order.
    static List<Integer> wetSlots(int n) {
        List<Integer> found = new ArrayList<>();
        search(1, n, scan(1, n), found);
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        N = in.nextInt();
        D = in.nextInt();
        WET = new int[N + 1];
        for (int i = 0; i < D; i++) WET[in.nextInt()] = 1;
        for (int i = 1; i <= N; i++) WET[i] += WET[i - 1];
        for (long size = 1; size < N; size *= 2) LIMIT += Math.min(size, D);
        List<Integer> found = wetSlots(N);
        System.out.println(found.size());
        StringBuilder out = new StringBuilder();
        for (int x : found) out.append(x).append(' ');
        if (!found.isEmpty()) System.out.println(out.toString().trim());
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
