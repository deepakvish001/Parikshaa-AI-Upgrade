import java.io.*;
import java.util.*;

public class Main {
    static int asked = 0, N, P, A, B, S;
    static final int TOP = 2000000000;

    // The load of shelf i. At most 29 calls.
    static int ask(int i) {
        if (++asked > 29 || i < 1 || i > N) {  // viz: ask
            System.out.println("Too many questions");
            System.exit(0);
        }
        if (i == P) return TOP;
        if (i < P) return TOP - A * (P - i) - (int) ((long) i * S % A);
        return TOP - B * (i - P) - (int) ((long) i * S % B);
    }

    static int read(int x, int n) {
        return x <= n ? ask(x) : -x;
    }

    // Return {shelf, load} of the heaviest shelf.
    static int[] heaviestShelf(int n) {
        // TODO: your code here
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        N = in.nextInt();
        P = in.nextInt();
        A = in.nextInt();
        B = in.nextInt();
        S = in.nextInt();
        // call heaviestShelf(N) and print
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
