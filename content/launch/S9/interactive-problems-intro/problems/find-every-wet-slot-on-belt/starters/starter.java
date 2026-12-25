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


    // Return the wet slots in increasing order.
    static List<Integer> wetSlots(int n) {
        // TODO: your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        N = in.nextInt();
        D = in.nextInt();
        WET = new int[N + 1];
        for (int i = 0; i < D; i++) WET[in.nextInt()] = 1;
        for (int i = 1; i <= N; i++) WET[i] += WET[i - 1];
        for (long size = 1; size < N; size *= 2) LIMIT += Math.min(size, D);
        // call wetSlots(N) and print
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
